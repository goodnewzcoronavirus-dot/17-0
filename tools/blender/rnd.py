import bpy,math,numpy as np
from mathutils import Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=24;s.cycles.use_denoising=True;s.view_settings.view_transform='AgX';return s
def mesh(name,V,F,VT=None,FT=None,smooth=True):
    # y-up dm -> z-up m
    m=bpy.data.meshes.new(name);P=np.c_[V[:,0],-V[:,2],V[:,1]]*.1;m.from_pydata(P.tolist(),[],F);
    if VT is not None:
        uv=m.uv_layers.new(name='UVMap');uv.data.foreach_set('uv',VT[np.array([i for f in FT for i in f])].astype('f4').ravel())
    if smooth:m.shade_smooth()
    o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o);return o
def world(hdr='/home/claude/src/hdri/kloofendal_48d_partly_cloudy_puresky.hdr',st=1.,rot=0):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links
    e=n.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(hdr);m=n.new('ShaderNodeMapping');c=n.new('ShaderNodeTexCoord');m.inputs['Rotation'].default_value[2]=rot;l.new(c.outputs['Generated'],m.inputs[0]);l.new(m.outputs[0],e.inputs[0]);l.new(e.outputs[0],n['Background'].inputs[0]);n['Background'].inputs[1].default_value=st
def mat(name,col=(.8,.8,.8),rough=.5,img=None,metal=0,sss=0,coat=0,normal=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.08
    if img:
        t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);m.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
    if normal:
        t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(normal);t.image.colorspace_settings.name='Non-Color';nn=m.node_tree.nodes.new('ShaderNodeNormalMap');m.node_tree.links.new(t.outputs[0],nn.inputs[1]);m.node_tree.links.new(nn.outputs[0],b.inputs['Normal'])
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Scale'].default_value=.02
    return m
def cam(pos,look,lens=50,res=(900,900),out='/tmp/o.png'):
    s=bpy.context.scene;c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector(look)-Vector(pos)).to_track_quat('-Z','Y').to_euler();c.lens=lens;s.camera=o;s.render.resolution_x,s.render.resolution_y=res;s.render.filepath=out;bpy.ops.render.render(write_still=True)
