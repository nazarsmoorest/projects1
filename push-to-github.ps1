# Push to GitHub - run from Project1 folder
# 1. Create a new repo on https://github.com/new (don't add README)
# 2. Replace YOUR_USERNAME and YOUR_REPO below with your GitHub username and repo name
# 3. Run: .\push-to-github.ps1

$remoteUrl = "https://github.com/YOUR_USERNAME/YOUR_REPO.git"  # <-- EDIT THIS

# Add remote only if not already added
$remotes = git remote
if ($remotes -notcontains "origin") {
    git remote add origin $remoteUrl
    Write-Host "Added remote: origin -> $remoteUrl"
} else {
    git remote set-url origin $remoteUrl
    Write-Host "Updated remote origin to: $remoteUrl"
}

# Push your current branch (master) and set upstream
git push -u origin master
