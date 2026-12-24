import subprocess
import os
import shutil

print("🚀 Building and deploying GLS2 to gh-pages...")
wt_dir = '/tmp/gls2-gh-pages'
if os.path.exists(wt_dir):
    shutil.rmtree(wt_dir)

subprocess.run(['git', 'worktree', 'add', '-B', 'gh-pages', wt_dir], check=True)

for item in os.listdir(wt_dir):
    if item != '.git':
        p = os.path.join(wt_dir, item)
        if os.path.isdir(p):
            shutil.rmtree(p)
        else:
            os.remove(p)

for item in os.listdir('dist'):
    s = os.path.join('dist', item)
    d = os.path.join(wt_dir, item)
    if os.path.isdir(s):
        shutil.copytree(s, d)
    else:
        shutil.copy2(s, d)

# Soportar rutas directas en GitHub Pages y fallback 404.html para SPA
shutil.copy2(os.path.join('dist', 'index.html'), os.path.join(wt_dir, '404.html'))
static_routes = (
    'S2',
    's2',
    'offline',
    'onboarding',
    'login',
    'registro',
    'inicio',
    'buscar',
    'reservas',
    'favoritos',
    'notificaciones',
    'anfitrion',
    'anfitrion/registro',
    'chofer',
    'chofer/registro',
    'perfil',
    'perfil/datos',
    'perfil/documentos',
    'perfil/seguridad',
    'perfil/soporte',
    'perfil/soporte/chat',
    'perfil/telefono',
    'perfil/ayuda',
    'perfil/legal',
)
for sub in static_routes:
    sub_dir = os.path.join(wt_dir, sub)
    os.makedirs(sub_dir, exist_ok=True)
    shutil.copy2(os.path.join('dist', 'index.html'), os.path.join(sub_dir, 'index.html'))

subprocess.run(['git', '-C', wt_dir, 'add', '-A'], check=True)
subprocess.run(['git', '-C', wt_dir, 'commit', '-m', 'Deploy GLS2 production build to GitHub Pages'], check=True)
subprocess.run(['git', '-C', wt_dir, 'push', '-u', 'origin', 'gh-pages', '--force'], check=True)
subprocess.run(['git', 'worktree', 'remove', '--force', wt_dir], check=True)

print("✅ Despliegue completado con éxito en GitHub Pages!")
