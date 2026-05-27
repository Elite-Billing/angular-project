HOW TO INSTALL AND RUN AN ANGULAR APP IN WINDOWS (STEP-BY-STEP)
============================================================

STEP 1: DOWNLOAD AND INSTALL NODE.JS
------------------------------------
1. Go to the official website: https://nodejs.org/
2. Download the LTS (Long Term Support) version installer for Windows.
3. Open the downloaded .msi file and follow the setup wizard.
4. IMPORTANT: Make sure the option "Add to PATH" is enabled/checked during setup.
5. Finish the installation.


STEP 2: VERIFY NODE.JS AND NPM INSTALLATION
-------------------------------------------
1. Open Command Prompt (cmd) or PowerShell.
2. Type the following command to check Node.js version:
   node -v
   (It should print a version number like v20.x.x or v22.x.x)
   
3. Type the following command to check NPM (Node Package Manager) version:
   npm -v
   (It should print a version number like 10.x.x)


STEP 3: INSTALL ANGULAR CLI GLOBALLY
------------------------------------
1. In your Command Prompt or PowerShell, run the following command:
   npm install -g @angular/cli
   
2. Wait for the installation to finish.
3. Verify the installation by typing:
   ng version
   (This will display the installed Angular CLI version and details)


STEP 4: FIX POWERSHELL SCRIPT ERROR (ONLY IF USING POWERSHELL)
--------------------------------------------------------------
If you try to run "ng" commands in PowerShell, Windows might show a security error ("script execution is disabled"). To fix this:
1. Open PowerShell as Administrator (Right-click -> Run as Administrator).
2. Run this command:
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
3. Type 'Y' and press Enter to confirm. Now close that window.


STEP 5: CLONE YOUR ANGULAR PROJECT FROM GITHUB
----------------------------------------------

Use below url to clone this project:
https://github.com/Elite-Billing/angular-project.git


STEP 6: RUN THE ANGULAR APPLICATION
-----------------------------------
1. Go inside your newly created project folder:
   cd angular-project
   npm install
   
2. Start the local development server by running:
   ng serve --open
   
3. The "--open" flag will automatically open your default browser and load the app at:
   http://localhost:4200

Done! You are now ready to start coding your Angular app.