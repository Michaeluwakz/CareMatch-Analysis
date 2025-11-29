#!/usr/bin/env python3
"""
Script to integrate all new sections into the main CareMatch HTML dashboard.
This will insert the Platform, AI/ML, Education, Policy Simulator, and AI Training sections.
"""

import os
import sys

# File paths
main_html = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/CareMatch_AI_Hackathon_Dashboard.html"
part1_file = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/NEW_SECTIONS_PART1.html"
part2_file = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/NEW_SECTIONS_PART2.html"
ai_training_file = "/Users/mykeluwakz/.gemini/antigravity/scratch/carematch-dashboard/NEW_SECTION_AI_TRAINING.html"
backup_html = main_html + ".backup"

# Read all files
print("📖 Reading files...")
with open(main_html, 'r', encoding='utf-8') as f:
    main_content = f.readlines()

with open(part1_file, 'r', encoding='utf-8') as f:
    part1_content = f.readlines()

with open(part2_file, 'r', encoding='utf-8') as f:
    part2_content = f.readlines()

with open(ai_training_file, 'r', encoding='utf-8') as f:
    ai_training_content = f.readlines()

# Create backup
print("💾 Creating backup...")
with open(backup_html, 'w', encoding='utf-8') as f:
    f.writelines(main_content)
print(f"   Backup saved: {backup_html}")

# Find insertion point (after line 858 - the </section> closing the solution section)
insertion_line = None
for i, line in enumerate(main_content):
    if i == 858:  # Line 858 (0-indexed = 857)
        insertion_line = i
        break

if insertion_line is None:
    print("❌ Could not find insertion point!")
    sys.exit(1)

print(f"✅ Found insertion point at line {insertion_line + 1}")

# Insert new sections
print("📝 Inserting new sections...")
new_content = (
    main_content[:insertion_line + 1] +  # Everything up to and including line 858
    ["\n        <!-- NEW SECTIONS INTEGRATED -->\n"] +
    part1_content[1:] +  # Skip first line (comment)
    part2_content[1:] +  # Skip first line
    ai_training_content[1:] +  # Skip first line
    ["\n        <!-- END NEW SECTIONS -->\n\n"] +
    main_content[insertion_line + 1:]  # Rest of original file
)

# Write integrated file
print("💾 Writing integrated file...")
with open(main_html, 'w', encoding='utf-8') as f:
    f.writelines(new_content)

print("\n✅ SUCCESS! Sections integrated.")
print(f"   Original lines: {len(main_content)}")
print(f"   New lines added: {len(part1_content) + len(part2_content) + len(ai_training_content)}")
print(f"   Total lines now: {len(new_content)}")
print(f"\n📁 Backup at: {backup_html}")
print("\n🎯 Next: Add JavaScript for Charts 8-14 and Policy Simulator")
