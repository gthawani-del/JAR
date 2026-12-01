"""Render the JAR hero mark. Run with blender -b -t 4 --python scripts/render-jar-mark.py."""
from math import cos, sin, pi
from pathlib import Path
import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    return mat


graphite = material("Brushed graphite", (0.25, 0.28, 0.31), 0.76, 0.28)
steel = material("Titanium", (0.43, 0.46, 0.48), 0.75, 0.31)
brass = material("Satin brass", (0.68, 0.37, 0.11), 0.71, 0.26)


def clip(points, axis, level, direction):
    if not points:
        return []
    output = []
    previous = points[-1]
    for point in points:
        inside = (point[axis] - level) * direction >= 0
        previous_inside = (previous[axis] - level) * direction >= 0
        if inside != previous_inside:
            fraction = (level - previous[axis]) / (point[axis] - previous[axis])
            output.append(tuple(a + fraction * (b - a) for a, b in zip(previous, point)))
        if inside:
            output.append(point)
        previous = point
    return output


# Build a solid plan profile, then divide it into architectural metal sections.
arc = [pi + (pi * i / 48) for i in range(49)]
outline = [(1.2 * cos(angle), -0.55 + 1.2 * sin(angle)) for angle in arc]
outline.extend([(1.2, 1.8), (0.53, 1.8)])
outline.extend((0.53 * cos(angle), -0.55 + 0.53 * sin(angle)) for angle in reversed(arc))

def make_section(profile, index, part):
    if len(profile) < 3:
        return
    size = len(profile)
    shift = {4: -0.075, 8: 0.06, 18: 0.08, 24: -0.08}.get(index, 0)
    vertices = [(x + shift, depth, height) for depth in (-0.39, 0.39) for x, height in profile]
    faces = [tuple(range(size)), tuple(reversed(range(size, 2 * size)))]
    for i in range(size):
        j = (i + 1) % size
        faces.append((j, i, i + size, j + size))
    mesh = bpy.data.meshes.new(f"Section {index + 1}.{part + 1}")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    section = bpy.data.objects.new(mesh.name, mesh)
    bpy.context.collection.objects.link(section)
    if index in {5, 6, 17, 23}:
        section.data.materials.append(brass)
    else:
        section.data.materials.append(steel if index % 4 == 0 else graphite)
    bevel = section.modifiers.new("Machined edge", "BEVEL")
    bevel.width, bevel.segments = 0.024, 3
    section.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")


for index in range(27):
    low = -1.749 + index * 0.132
    # Across the open part of the hook, the left and right slabs are separate solids.
    sides = [clip(outline, 0, 0, side) for side in (-1, 1)] if -1.08 < low < -0.55 else [outline]
    for part, side in enumerate(sides):
        make_section(clip(clip(side, 1, low, 1), 1, low + 0.105, -1), index, part)


def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def area(name, location, energy, color, size):
    lamp = bpy.data.lights.new(name, "AREA")
    lamp.energy, lamp.color, lamp.shape, lamp.size = energy, color, "DISK", size
    obj = bpy.data.objects.new(name, lamp)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    aim(obj, (0, 0, 0))


area("Large overhead softbox", (-3, -4, 6), 880, (1.0, 0.87, 0.69), 5)
area("Cool edge strip", (5, 0, 2), 1050, (0.72, 0.84, 1), 3)
area("Front fill", (1, -5, -1), 480, (0.87, 0.91, 1), 4)
area("Rim", (-3, 3, 4), 950, (1, 0.71, 0.41), 3)

scene = bpy.context.scene
camera = bpy.data.cameras.new("Hero camera")
scene.camera = bpy.data.objects.new("Hero camera", camera)
bpy.context.collection.objects.link(scene.camera)
scene.camera.location = (4.8, -13, 3.05)
aim(scene.camera, (0.06, 0, 0.05))
camera.type, camera.ortho_scale = "ORTHO", 4.65
scene.world = bpy.data.worlds.new("Studio")
scene.world.use_nodes = True
scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.26
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.cycles.use_denoising = False
scene.render.film_transparent = True
scene.render.resolution_x, scene.render.resolution_y = 880, 960
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.quality = 87
scene.render.filepath = str(Path(__file__).resolve().parents[1] / "public/brand/jar-mark.webp")
bpy.ops.render.render(write_still=True)
