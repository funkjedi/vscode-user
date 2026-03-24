const vscode = require('vscode');
const speller = require('yandex-speller');
const path = require('path');

function activate(context) {
    let spellCheckDisposable = vscode.commands.registerCommand('extension.spellCheck', function () {
        const editor = vscode.window.activeTextEditor;
        const text = editor.document.getText(editor.selection);

        let settings = {
            format: 'plain',
            lang: 'en',
            requestLimit: 2,
            timeout: 500,
            options: {
                //ignoreUppercase: true,
                //ignoreDigits: true,
                //ignoreUrls: true,
                //findRepeatWords: false,
                //ignoreLatin: true,
                //noSuggest: false,
                //flagLatin: true,
                //byWords: true,
                //ignoreCapitalization: true,
                //ignoreRomanNumerals: true,
            }
        };

        function callback(error, body) {
            try {
                let text = body[0].s[0];

                editor.edit(builder => {
                    builder.replace(editor.selection, text);
                });
            } catch (e) {}
        }

        speller.checkText(text, callback, settings);
    });

    let copyCodeRefDisposable = vscode.commands.registerCommand('extension.copyCodeReference', async function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('No active editor');
            return;
        }

        const document = editor.document;
        const selection = editor.selection;

        const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);

        let relativePath;
        if (workspaceFolder) {
            relativePath = path.relative(workspaceFolder.uri.fsPath, document.uri.fsPath);
        } else {
            relativePath = document.uri.fsPath;
        }

        const startLine = selection.start.line + 1;
        const endLine = selection.end.line + 1;

        let output;

        if (selection.isEmpty) {
            output = `${relativePath}#L${startLine}`;
        } else if (startLine === endLine) {
            output = `${relativePath}#L${startLine}`;
        } else {
            output = `${relativePath}#L${startLine}-L${endLine}`;
        }

        await vscode.env.clipboard.writeText(output);
        vscode.window.showInformationMessage(`Copied code reference: ${output}`);
    });

    context.subscriptions.push(spellCheckDisposable, copyCodeRefDisposable);
}

function deactivate() {
    //
}


exports.activate = activate;
exports.deactivate = deactivate;
