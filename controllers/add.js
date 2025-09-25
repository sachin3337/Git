const fs = require('fs').promises;
const path = require('path');

async function addRepo(filePath){
    const repoPath = path.resolve(process.cwd(),".sachinGit");
    const stagingPath = path.join(repoPath,"staging");// creating the stagin file inside in sachinGit

    try {
        await fs.mkdir(stagingPath,{recursive:true});// here actualy create
        const fileName = path.basename(filePath); // file name fron terminal
        await fs.copyFile(filePath,path.join(stagingPath, fileName)) // here we copy that console file
        console.log(`File ${fileName} added to the staging area!`)
    } catch (error) {
        console.log("Error adding file :", error)
    }
}

module.exports = {addRepo};