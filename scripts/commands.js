const vscode = require("vscode");

async function openInNewWindow(folderPath) {
  const choice = await vscode.window.showInformationMessage(
    "Do you want to open project in new window ?",
    "Yes",
    "No"
  );
  console.log(choice);
  if (choice != null) {
    if (choice === "Yes") {
      try {
        await vscode.commands.executeCommand(
          "vscode.openFolder",
          vscode.Uri.file(folderPath)
        );
      } catch (error) {
        console.log(error);
      }
    }
  } else vscode.window.showErrorMessage("Next time, choose a valid option");
}

/**
 * Pergunta se o usuário deseja fazer o commit inicial dos arquivos e, caso sim,
 * faz o commit com a mensagem ":tada: initial commit".
 *
 * @param {string} folderPath - O caminho da pasta do projeto.
 */
async function promptAndCommitInitial(folderPath) {
  const choice = await vscode.window.showInformationMessage(
    "Do you want to commit all files?",
    "Yes",
    "No"
  );
  if (choice != null) {
    if (choice === "Yes") {
      await commitAllFiles(folderPath, ":tada: initial commit");
      const choice = await vscode.window.showInformationMessage(
        "Do you want to push the commit to the remote repository?",
        "Yes",
        "No"
      );
      if (choice != null) {
        if (choice === "Yes") {
          await pushCommit(folderPath);
        }
      }
      else vscode.window.showErrorMessage("Next time, choose a valid option");
    }
  } else {
    vscode.window.showErrorMessage("Invalid choice. Please choose a valid option.");
  }
}


module.exports = { openInNewWindow, promptAndCommitInitial };
