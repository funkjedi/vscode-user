
const vscode = require('vscode');
const speller = require('yandex-speller');


function activate(context) {
    let disposable = vscode.commands.registerCommand('extension.spellCheck', function () {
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

    context.subscriptions.push(disposable);
}


function deactivate() {
    //
}


exports.activate = activate;
exports.deactivate = deactivate;
