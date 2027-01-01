"""Blender: rechnet mit Cycles, wie das Licht auf Körper und Sand fällt, für jedes Bild des Ablaufs.

Liest ablauf.npz aus rutsch.py und schreibt licht.npz: je Bild die Helligkeit auf dem Sand, geteilt durch
die Helligkeit auf ebenem Sand. So stehen auch die Schatten drin, die der Körper in Öffnung und Schnitte wirft.
Aufruf:  b/bin/python blender_licht.py ABLAGE
"""
import os, sys, time
import bpy, numpy as np
AUS = sys.argv[1]; P = 192
d = np.load(os.path.join(AUS, 'ablauf.npz')); H, W = d['hoehe'], float(d['weit'])
bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
c.device, c.samples, c.use_denoising, c.max_bounces, c.diffuse_bounces = 'CPU', 48, False, 2, 2
s.render.resolution_x = s.render.resolution_y = P; s.render.film_transparent = False
s.view_settings.view_transform = 'Raw'; s.render.image_settings.file_format = 'OPEN_EXR'; s.render.image_settings.color_depth = '32'
k = bpy.data.objects.new('Kamera', bpy.data.cameras.new('Kamera')); k.data.type, k.data.ortho_scale = 'ORTHO', 2 * W; k.location.z = 10
s.collection.objects.link(k); s.camera = k
l = bpy.data.objects.new('Sonne', bpy.data.lights.new('Sonne', 'SUN')); l.data.energy, l.data.angle = 3, .22
from mathutils import Vector
s.collection.objects.link(l)
s.world = bpy.data.worlds.new('Himmel'); s.world.color = (.45, .45, .45)
m = bpy.data.materials.new('Sand'); m.use_nodes = True; n = m.node_tree; n.nodes.clear()
a, b = n.nodes.new('ShaderNodeBsdfDiffuse'), n.nodes.new('ShaderNodeOutputMaterial'); a.inputs[0].default_value = (.5, .5, .5, 1); n.links.new(a.outputs[0], b.inputs[0])
N = H.shape[1]; g = ((np.arange(N) + .5) / N * 2 - 1) * W; x, y = np.meshgrid(g, -g)
i = np.arange(N * N).reshape(N, N); f = np.stack([i[1:, :-1], i[1:, 1:], i[:-1, 1:], i[:-1, :-1]], -1).reshape(-1, 4)
me = bpy.data.meshes.new('Sand'); me.from_pydata(np.stack([x, y, H[0]], -1).reshape(-1, 3).tolist(), [], f.tolist()); me.materials.append(m)
me.polygons.foreach_set('use_smooth', [True] * len(f)); s.collection.objects.link(bpy.data.objects.new('Sand', me))
aus, t0 = [], time.time()
for bild, z in enumerate(H):
    # Das Licht steht zuerst tief und steigt mit der Kugel: lange Schatten am Anfang
    l.rotation_euler = Vector((-.62, .78, .5 + .45 * min(1, bild / 20))).to_track_quat('Z', 'Y').to_euler()
    me.vertices.foreach_set('co', np.stack([x, y, z], -1).astype('float32').ravel()); me.update()
    s.render.filepath = os.path.join(AUS, 'licht.exr'); bpy.ops.render.render(write_still=True)
    b = bpy.data.images.load(s.render.filepath); p = np.array(b.pixels[:], 'float32').reshape(P, P, 4)[::-1, :, 0]; bpy.data.images.remove(b); aus.append(p / np.median(p[:28, :28]))
aus = np.array(aus)   # geteilt durch den ebenen Sand links oben, wo nie Schatten liegt
np.savez_compressed(os.path.join(AUS, 'licht.npz'), licht=aus); print('Cycles', round(time.time() - t0), 's, max', aus.max(), 'min', aus.min())
