export const versionControlModule = {
  id: 'version-control',
  title: 'Version Control (Git)',
  icon: '🔀',
  subModules: [
    {
      id: 'git-basics',
      title: 'Git Basics',
      groups: [
        {
          id: 'git-basics-g1',
          title: 'Module 1',
          questions: [
            { q: 'git init creates:', options: ['A new Git repository', 'A new branch', 'A commit', 'A remote'], answer: 0 },
            { q: 'git clone copies:', options: ['A remote repository locally', 'Only current branch', 'Only commits', 'Only files'], answer: 0 },
            { q: 'git add stages:', options: ['Changes for commit', 'Completed commits', 'Remote changes', 'Branch changes'], answer: 0 },
            { q: 'git commit saves:', options: ['Staged changes with message', 'All working directory changes', 'Remote changes', 'Unstaged changes'], answer: 0 },
            { q: 'git status shows:', options: ['State of working directory and staging', 'Commit history', 'Branch list', 'Remote URLs'], answer: 0 },
            { q: 'git log displays:', options: ['Commit history', 'Working directory', 'Staged changes', 'Remote branches'], answer: 0 },
            { q: 'git diff shows:', options: ['Differences between commits/working dir', 'Commit messages', 'Branch names', 'Remote addresses'], answer: 0 },
            { q: 'git branch creates:', options: ['A new branch pointer', 'A new commit', 'A remote connection', 'A tag'], answer: 0 },
            { q: 'git checkout switches:', options: ['Between branches or commits', 'Between remotes', 'Between repositories', 'Between users'], answer: 0 },
            { q: 'git merge combines:', options: ['Two branches together', 'Two repositories', 'Two remotes', 'Two commits'], answer: 0 }
          ]
        },
        {
          id: 'git-basics-g2',
          title: 'Module 2',
          questions: [
            { q: 'git pull is:', options: ['fetch + merge from remote', 'fetch + rebase', 'clone + merge', 'pull only'], answer: 0 },
            { q: 'git push sends:', options: ['Local commits to remote', 'Remote commits to local', 'Only staged changes', 'Untracked files'], answer: 0 },
            { q: 'git remote manages:', options: ['Connections to remote repositories', 'Local branches', 'Commit history', 'Git configuration'], answer: 0 },
            { q: 'git fetch downloads:', options: ['Remote changes without merging', 'And merges automatically', 'Only current branch', 'All files'], answer: 0 },
            { q: 'Conflict occurs when:', options: ['Same file part is modified in both branches', 'Files are renamed', 'Branch is deleted', 'Remote is offline'], answer: 0 },
            { q: 'Merge conflict markers are:', options: ['<<<<<<<, =======, >>>>>>>', '<!---, --->, <----', '<<<, ===, >>>', '{{{, }}}'], answer: 0 },
            { q: 'git rebase:', options: ['Reapplies commits on top of another base', 'Creates merge commit', 'Deletes commits', 'Creates branches'], answer: 0 },
            { q: 'git stash temporarily:', options: ['Saves working directory changes', 'Deletes changes', 'Commits changes', 'Pushes to remote'], answer: 0 },
            { q: 'git tag marks:', options: ['Specific commit as important', 'Branch head', 'Remote connection', 'File version'], answer: 0 },
            { q: 'git reset undoes:', options: ['Commits or staged changes', 'Only remote changes', 'Branch creation', 'Tag creation'], answer: 0 }
          ]
        },
        {
          id: 'git-basics-g3',
          title: 'Module 3',
          questions: [
            { q: 'HEAD points to:', options: ['Current commit/branch reference', 'Repository root', 'Remote server', 'Git config'], answer: 0 },
            { q: 'Detached HEAD means:', options: ['Not on any branch, on a specific commit', 'Branch is deleted', 'Repository is empty', 'Remote is disconnected'], answer: 0 },
            { q: 'Fast-forward merge happens when:', options: ['No divergent commits, just moves pointer', 'Conflicts are resolved', 'Branches are merged', 'Remote is synced'], answer: 0 },
            { q: 'Three-way merge needs:', options: ['Two branches + common ancestor', 'Only two branches', 'Only one branch', 'Remote repository'], answer: 0 },
            { q: 'git cherry-pick:', options: ['Applies specific commit from another branch', 'Deletes commit', 'Creates branch', 'Tags commit'], answer: 0 },
            { q: 'git revert creates:', options: ['New commit that undoes previous commit', 'Deletes commit', 'Resets branch', 'Stashes changes'], answer: 0 },
            { q: '.gitignore file:', options: ['Specifies intentionally untracked files', 'Ignores all files', 'Removes files', 'Backs up files'], answer: 0 },
            { q: 'git config --global sets:', options: ['Global Git configuration values', 'Per-repo config', 'Remote config', 'Branch config'], answer: 0 },
            { q: 'git bisect helps:', options: ['Find commit that introduced bug', 'Binary search commits', 'Split branches', 'Merge commits'], answer: 0 },
            { q: 'Workflow — feature branch workflow uses:', options: ['Separate branch per feature', 'Single branch for all', 'No branching', 'Only main branch'], answer: 0 }
          ]
        }
      ]
    }
  ]
};
