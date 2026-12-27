import bpy
import sys
from pathlib import Path
out = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
out.mkdir(parents=True, exist_ok=True)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
bpy.ops.mesh.primitive_cube_add(size=2)
bpy.context.object.name = "Toolkit test cube"
bpy.ops.export_scene.gltf(filepath=str(out / "blender-smoke.glb"), export_format="GLB")
print("TOOLKIT_EXPORT_OK", out / "blender-smoke.glb")
