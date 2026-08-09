import os

target = '<link rel="icon" href="assets/images/icons/favicon.svg" type="image/svg+xml">'
replacement = '<link rel="icon" href="assets/images/icons/favicon.png" type="image/png">\n  <link rel="icon" href="assets/images/icons/favicon.svg" type="image/svg+xml">'

updated_files = []
for file in os.listdir('.'):
    if file.endswith('.html'):
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
        if target in content:
            content = content.replace(target, replacement)
            with open(file, 'w', encoding='utf-8') as f:
                f.write(content)
            updated_files.append(file)

print(f"Successfully updated HTML files: {', '.join(updated_files)}")
