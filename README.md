> [!NOTE]
> This project has moved to Codeberg! I still wanna keep this one updated to ensure proper compatibility with Steam in the future, but I'm not using GitHub anymore. You probably won't see this indicator on any other repos, with that in mind.  
> You can find future updates for it [here!](https://codeberg.org/DamiennesStupidCodeLMAO/steam-cozyclock-screensaver/)
# steam-cozyclock-screensaver
 <img width="1920" height="1080" alt="Screenshot of cozyclock as seen in Steam Big Picture" src="https://github.com/user-attachments/assets/0c579432-e778-46c7-a3b2-29ded9addb65" />

## A cozy, customizable Steam Big Picture screensaver showing the current date and time!

### Installation

Download the repository as a zip, extract the folder inside (or, alternatively, use `git clone` to get the folder directly) and put it in the following folder:

**Linux** (Includes SteamOS, Bazzite, CachyOS): `~/.steam/root/config/uioverrides/screensavers/`    
**Windows**: `C:\Program Files (x86)\Steam\config\uioverrides\screensavers\`     
**MacOS**: `~/Library/Application Support/Steam/config/uioverrides/screensavers/`      

This folder doesn't exist by default, you'll have to make it yourself. Only tested on Linux, 

### Customization
 
 All customization options can be found in the styles.css. See the example below:
 ```
:root {
    /* THESE ARE CHANGEABLE VARIABLES! Have fun :3 */

    /* basic customization, images and colors */
    --zoom: 100; /* treated as a percentage. use this to help with scaling to match your resolution, especially at high resolutions*/
    --preferred-font-family: "Motiva Sans"; /* default is Motiva Sans, will fallback to sans-serif if not found */
    --clock-color: white; /* default is white */
    --background-gradient-color: rgba(0,0,0,0.85); /*Replace this with rgba(0,0,0,0) if you don't want it.*/
    --background-gradient-color-lower: var(--background-gradient-color); /*Default is var(--background-gradient-color), here for if you really want it!*/
    --background-image: url("assets/background.webp"); /* Best to replace file instead of changing the path, unless different format. Crops to match aspect ratio.*/
    --background-anchor: bottom; /* bottom, center, top - used to define what the background is anchored by if cropped due to mismatch in aspect */

    /* advanced customization, used to toggle, reposition, resize, etc elements */
    --seconds-display: flex; /* set to "none" for... self explanatory innit. set to flex otherwise*/
    --clock-padding: 0.25em; /* default is 0.25em */
    --clock-size: 4rem; /* default is 4rem */

    /* these only apply if --time-format is set to 12*/
    --inactive-clock-segment-display: none; /* set to "none" for... self explanatory innit. set to block otherwise*/
    --inactive-clock-segment-color: grey; /* default is grey */

    /* the below are scripting variables, not CSS; they affect how the javascript functions*/
    --date-format: "ymd"; /* what order to display date in, dmy can be put in any order*/
    --date-separator: -; /* custom date separator. - or / are the best options but i wont stop you from puttting Supercalifragilisticexpialidocious in there. */
    --use-shortyear: true; /* whether to use YY or YYYY, default is false (YYYY) */
    --date-append-zeroes: true; /* whether to append 0 for months and days below 10 */
    --time-format: 24; /* 12 or 24 hour clock. broken values fallback to 12 */

}
 ```
 The default background is a 5 second clip from the video found at https://www.youtube.com/watch?v=FqnAV6tkwzA. 
 This clip is an official Minecraft production, I didn't make it, full credits to Mojang/Microsoft.

 
