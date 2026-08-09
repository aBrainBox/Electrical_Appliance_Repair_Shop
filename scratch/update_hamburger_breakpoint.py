import os
import re

html_replacements = {
    'navbar-expand-lg': 'navbar-expand-xl',
    'mb-lg-0 align-items-lg-center': 'mb-xl-0 align-items-xl-center',
    'flex-lg-row align-items-start align-items-lg-center': 'flex-xl-row align-items-start align-items-xl-center',
    'order-1 order-lg-2': 'order-1 order-xl-2',
    'order-2 order-lg-1 mt-2 mt-lg-0': 'order-2 order-xl-1 mt-2 mt-xl-0',
}

# Update HTML files
updated_html = []
for file in os.listdir('.'):
    if file.endswith('.html'):
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original = content
        for old, new in html_replacements.items():
            content = content.replace(old, new)
            
        if content != original:
            with open(file, 'w', encoding='utf-8') as f:
                f.write(content)
            updated_html.append(file)
            
print(f"Updated HTML files: {', '.join(updated_html)}")

# Update style.css
css_file = 'assets/css/style.css'
with open(css_file, 'r', encoding='utf-8') as f:
    css_content = f.read()

# Update media queries for offcanvas dark mode and scrolled navbar to apply up to 1199.98px
css_content = re.sub(
    r'(13\. Dark Theme Offcanvas / Hamburger Menu Overrides\s*-+\s*\*/\s*)@media \(max-width: 991\.98px\)',
    r'\1@media (max-width: 1199.98px)',
    css_content
)

css_content = re.sub(
    r'(14\. Scrolled Navbar \+ Open Offcanvas Alignment\s*-+\s*\*/\s*)@media \(max-width: 991\.98px\)',
    r'\1@media (max-width: 1199.98px)',
    css_content
)

with open(css_file, 'w', encoding='utf-8') as f:
    f.write(css_content)
    
print("Updated style.css")
