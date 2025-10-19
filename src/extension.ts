// // The module 'vscode' contains the VS Code extensibility API
// // Import the module and reference it with the alias vscode in your code below
// import * as vscode from 'vscode';

// // This method is called when your extension is activated
// // Your extension is activated the very first time the command is executed
// export function activate(context: vscode.ExtensionContext) {

// 	// Use the console to output diagnostic information (console.log) and errors (console.error)
// 	// This line of code will only be executed once when your extension is activated
// 	console.log('Congratulations, your extension "cursor-cut-macro" is now active!');

// 	// The command has been defined in the package.json file
// 	// Now provide the implementation of the command with registerCommand
// 	// The commandId parameter must match the command field in package.json
// 	const disposable = vscode.commands.registerCommand('cursor-cut-macro.helloWorld', () => {
// 		// The code you place here will be executed every time your command is executed
// 		// Display a message box to the user
// 		vscode.window.showInformationMessage('Hello World from cursor-cut-macro!');
// 	});

// 	context.subscriptions.push(disposable);
// }

// // This method is called when your extension is deactivated
// export function deactivate() {}
import * as vscode from 'vscode'

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    'extension.cutToLineEnd',
    async () => {
      const editor = vscode.window.activeTextEditor
      if (!editor) {
        return
      }

      const { selection, document } = editor
      const position = selection.active
      const line = document.lineAt(position.line)

      const range = new vscode.Range(position, line.range.end)
      editor.selection = new vscode.Selection(range.start, range.end)

      await vscode.commands.executeCommand('editor.action.clipboardCutAction')
    }
  )

  context.subscriptions.push(disposable)
}

export function deactivate() {}
