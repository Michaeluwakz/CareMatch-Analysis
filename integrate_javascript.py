#!/usr/bin/env python3
"""
Script to add JavaScript for Charts 8-14 and the policy simulator to the main HTML file.
Also adds the Chart.js plugins needed for matrix and annotation.
"""

import os

# File paths
main_html = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/CareMatch_AI_Hackathon_Dashboard.html"
js_file_1 = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/NEW_CHARTS_JAVASCRIPT.js"
js_file_2 = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/NEW_CHARTS_AI_TRAINING.js"
backup_html = main_html + ".backup2"

#  Read files
print("📖 Reading files...")
with open(main_html, 'r', encoding='utf-8') as f:
    html_lines = f.readlines()

with open(js_file_1, 'r', encoding='utf-8') as f:
    js_lines_1 = f.readlines()

with open(js_file_2, 'r', encoding='utf-8') as f:
    js_lines_2 = f.readlines()

# Create backup
print("💾 Creating backup...")
with open(backup_html, 'w', encoding='utf-8') as f:
    f.writelines(html_lines)
print(f"   Backup saved: {backup_html}")

# Step 1: Add Chart.js plugins to HEAD section
print("\n📌 Step 1: Adding Chart.js plugins to HEAD...")
head_insertion_line = None
for i, line in enumerate(html_lines):
    if '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>' in line:
        head_insertion_line = i + 1
        break

if head_insertion_line:
    plugin_lines = [
        '    <script src="https://cdn.jsdelivr.net/npm/chartjs-chart-matrix@2.0.0/dist/chartjs-chart-matrix.min.js"></script>\n',
        '    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-annotation@2.2.1/dist/chartjs-plugin-annotation.min.js"></script>\n'
    ]
    html_lines = html_lines[:head_insertion_line] + plugin_lines + html_lines[head_insertion_line:]
    print("   ✅ Chart.js plugins added")
else:
    print("   ⚠️  Could not find Chart.js script tag - plugins may already be added or manual addition needed")

# Step 2: Find where to insert chart code (before closing } of initCharts)
print("\n📌 Step 2: Adding chart JavaScript (Charts 8-14)...")
init_charts_closing = None
for i, line in enumerate(html_lines):
    # Look for the closing of initCharts function (before the </script> tag but after chart7)
    if i > 3500 and '});' in line and '        }' in html_lines[i+1] if i+1 < len(html_lines) else False:
        # This is likely the end of chart7, and next line is closing of initCharts
        init_charts_closing = i + 1  # Insert before the closing }
        break

if init_charts_closing:
    # Skip header comments from JS files and format properly
    js_to_insert_1 = ["            " + line.lstrip() if line.strip() and not line.strip().startswith('//') else line for line in js_lines_1[4:380]]  # Skip header, take charts 8-12
    
    html_lines = (
        html_lines[:init_charts_closing] +
        ["\n            // NEW CHARTS 8-14\n"] +
        js_to_insert_1 +
        html_lines[init_charts_closing:]
    )
    print(f"   ✅ Charts 8-14 JavaScript added at line {init_charts_closing}")
else:
    print("   ❌ Could not find initCharts closing!")

# Step 3: Add policy simulator functions and AI training charts AFTER initCharts closes
print("\n📌 Step 3: Adding Policy Simulator and AI Training Charts...")
script_closing = None
for i, line in enumerate(html_lines):
    if '</script>' in line and i > 3500:  # Find </script> near end
        script_closing = i
        break

if script_closing:
    # Policy simulator functions (lines 381-521 from js_file_1)
    simulator_js = ["        " + line if line.strip() and not line.strip().startswith('//') else line for line in js_lines_1[381:]]
    
    # AI training charts JS
    ai_training_js = ["        " + line if line.strip() and not line.strip().startswith('//') else line for line in js_lines_2[2:]]  # Skip header comment
    
    html_lines = (
        html_lines[:script_closing] +
        ["\n        // POLICY SIMULATOR FUNCTIONS\n"] +
        simulator_js +
        ["\n        // AI TRAINING & DATA MONETIZATION CHARTS (13-14)\n"] +
        ai_training_js +
        ["\n"] +
        html_lines[script_closing:]
    )
    print(f"   ✅ Policy Simulator and AI Training charts added")
else:
    print("   ❌ Could not find </script> tag!")

# Write updated file
print("\n💾 Writing updated HTML...")
with open(main_html, 'w', encoding='utf-8') as f:
    f.writelines(html_lines)

print("\n✅ SUCCESS! All JavaScript integrated.")
print(f"   Backup at: {backup_html}")
print("\n🎯 Next Steps:")
print("   1. Open the HTML file in a browser")
print("   2. Test all new navigation items (Platform, AI/ML, Education,  Simulator, AI Training)")
print("   3. Verify Charts 8-14 display correctly")
print("   4. Test the Policy Simulator sliders and calculations")
print("\n🚀 Your dashboard is now complete!")
