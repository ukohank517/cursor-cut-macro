### 利用方法: 

cursortで:

Extensions: Install from VSIX

keybindins.jsonに下記内容を追加:

```
    {
        "key": "ctrl+k",
        "command": "extension.cutToLineEnd",
        "when": "!editorHasSelection"
    },
```

