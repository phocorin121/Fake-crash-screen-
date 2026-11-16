"""Check that the APK contains exactly the current, unchanged Web assets."""
import hashlib
import pathlib
import sys
import zipfile

root = pathlib.Path(__file__).resolve().parent.parent
files = [root / name for name in (
    'index.html', 'arthropods.js', 'glass.js', 'screen-effects.js',
    'explore.js', 'explore.css', 'ASSET_LICENSES.md',
)] + sorted((root / 'assets').glob('*.webp'))
with zipfile.ZipFile(sys.argv[1]) as apk:
    assert apk.testzip() is None, 'Corrupt ZIP entry'
    expected = set()
    for file in files:
        name = 'assets/web/' + file.relative_to(root).as_posix()
        expected.add(name)
        assert hashlib.sha256(apk.read(name)).digest() == hashlib.sha256(file.read_bytes()).digest(), name
    actual = {name for name in apk.namelist() if name.startswith('assets/web/') and not name.endswith('/')}
    assert actual == expected, f'Unexpected/missing Web assets: {actual ^ expected}'
print(f'PASS: ZIP integrity and all {len(files)} packaged Web assets match source SHA-256')
