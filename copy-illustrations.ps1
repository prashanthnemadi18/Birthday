# Run this script in PowerShell once to copy the 14 generated watercolor storybook
# illustrations into d:\Birthday-project\assets\illustrations\ so the entire website
# becomes 100% self-contained and portable for hosting or sharing on Android mobile.

$src = "C:\Users\prash\.gemini\antigravity\brain\4602b3e5-cd52-44ba-8d02-0f1a6f67c4d7"
$dst = Join-Path $PSScriptRoot "assets\illustrations"

New-Item -ItemType Directory -Force -Path $dst | Out-Null

$map = @{
  "01_primary_school_1797836794118.jpg"             = "01-primary-school.jpg"
  "karnataka_classroom_bench_fight_1797836857481.jpg" = "02-childhood-fights.jpg"
  "03_childhood_care_1797836791805.jpg"             = "03-childhood-care.jpg"
  "04_highschool_bicycles_1797836792238.jpg"        = "04-highschool-bicycles.jpg"
  "05_highschool_absence_1797836789199.jpg"         = "05-highschool-absence.jpg"
  "06_highschool_return_1797836800780.jpg"          = "06-highschool-return.jpg"
  "07_college_beside_school_1797836809207.jpg"      = "07-college-beside-school.jpg"
  "08_puc_late_night_calls_1797836816528.jpg"       = "08-puc-late-night-calls.jpg"
  "09_degree_bus_shoulder_1797836806491.jpg"        = "09-degree-bus-shoulder.jpg"
  "10_degree_first_bite_1797836799454.jpg"          = "10-degree-first-bite.jpg"
  "south_indian_muguthi_gift_storybook_1797836846777.jpg" = "11-degree-nose-pin.jpg"
  "south_indian_couple_park_dusk_1797836846943.jpg" = "12-adulthood-together.jpg"
  "birthday_celebration_finale_1797836850609.jpg"   = "14-birthday-cake.jpg"
  "starry_finale_couple_watercolor_1797836849231.jpg" = "15-midnight-finale.jpg"
}

foreach ($entry in $map.GetEnumerator()) {
  $from = Join-Path $src $entry.Key
  $to = Join-Path $dst $entry.Value
  if (Test-Path $from) {
    Copy-Item -Path $from -Destination $to -Force
    Write-Host "Copied $($entry.Value)" -ForegroundColor Green
  } else {
    Write-Warning "Missing source file: $from"
  }
}

Write-Host "`nDone! All portable illustrations are ready inside assets\illustrations\" -ForegroundColor Cyan
