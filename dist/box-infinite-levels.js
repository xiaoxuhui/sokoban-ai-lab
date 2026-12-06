'use strict';
// Original vanilla files; numbered by exact, unique solution matches.
// https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english
// https://github.com/hotwords123/parabox/tree/main/levels/vanilla
Object.assign(BoxCampaign, {
  "infiniteExit": [
    {
      "title": "无限退出 1",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "iexit_just_push_out",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 3 2 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 3 0 0 0\n\tWall 3 4 0 0 0\n\tWall 3 5 0 0 0\n\tWall 3 6 0 0 0\n\tWall 3 7 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 3 0 0 0\n\tWall 4 5 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 7 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 4 7 PlayerButton\n\tBlock 1 2 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#########",
        "#### ####",
        "####     ",
        "######## ",
        "   #     ",
        "   ## ###",
        "      ###",
        "   ## ###",
        "   ######"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 2",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "iexit_garbage_dump_0",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 2 1 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 0 6 PlayerButton\n\tBlock 0 7 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 1 7 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 2 7 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 3 7 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 4 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 7 6 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#########",
        "      ###",
        " ##   ###",
        "##    ###",
        "#     ###",
        "##    ###",
        "#     ###",
        "##    ###",
        "##    ###"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448",
        "箱 2": "#ffad33",
        "箱 3": "#ffad33",
        "箱 4": "#ffad33",
        "箱 5": "#ffad33",
        "箱 6": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 3",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "iexit_garbage_dump",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 1 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tFloor 6 0 PlayerButton\n\tBlock 3 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 5 0 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 1 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 2 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#######",
        "##    #",
        "##    #",
        "##    #",
        "#     #",
        "#     #",
        "#   #  "
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448",
        "箱 2": "#ffad33",
        "箱 3": "#ffad33",
        "箱 4": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 4",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "vanilla_inf_exit",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 2 5 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tFloor 6 6 PlayerButton\n\tBlock 3 1 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 5 2 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 3 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 4 4 3 3 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 5 5 6 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 6 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "## ##  ",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448",
        "箱 3": "#ffad33",
        "箱 2": "#ffad33",
        "箱 4": "#ffad33",
        "箱 6": "#ffad33",
        "箱 5": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 5",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_ref_first",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 4 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 2 1 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 6 0 0 0\n\tFloor 4 3 Button\n\tFloor 4 4 PlayerButton\n\tBlock 3 3 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#######",
        "##     ",
        "#      ",
        "#      ",
        "#      ",
        "#      ",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 6",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_help_out",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 11 11 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 2 4 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 2 6 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 0 9 0 0 0\n\tWall 0 10 0 0 0\n\tWall 1 10 0 0 0\n\tWall 2 10 0 0 0\n\tWall 3 10 0 0 0\n\tWall 4 10 0 0 0\n\tWall 5 3 0 0 0\n\tWall 5 4 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 6 0 0 0\n\tWall 5 8 0 0 0\n\tWall 5 9 0 0 0\n\tWall 5 10 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 8 0 0 0\n\tWall 6 9 0 0 0\n\tWall 6 10 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 8 0 0 0\n\tWall 7 9 0 0 0\n\tWall 7 10 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 8 0 0 0\n\tWall 8 9 0 0 0\n\tWall 8 10 0 0 0\n\tWall 9 3 0 0 0\n\tWall 9 8 0 0 0\n\tWall 9 9 0 0 0\n\tWall 9 10 0 0 0\n\tWall 10 0 0 0 0\n\tWall 10 1 0 0 0\n\tWall 10 2 0 0 0\n\tWall 10 3 0 0 0\n\tWall 10 4 0 0 0\n\tWall 10 5 0 0 0\n\tWall 10 6 0 0 0\n\tWall 10 7 0 0 0\n\tWall 10 8 0 0 0\n\tWall 10 9 0 0 0\n\tWall 10 10 0 0 0\n\tFloor 7 4 Button\n\tFloor 8 4 Button\n\tFloor 9 4 PlayerButton\n\tBlock 2 2 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "###########",
        "#    ######",
        "#    ######",
        "#         #",
        "#    #    #",
        "#    #    #",
        "#    #    #",
        "#    ######",
        "#         #",
        "#         #",
        "#         #"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 7",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "iexit_peel",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 5 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 3 6 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 6 0 0 0\n\tWall 4 7 0 0 0\n\tWall 4 8 0 0 0\n\tFloor 3 2 Button\n\tFloor 4 2 Button\n\tFloor 5 2 PlayerButton\n\tBlock 4 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#####    ",
        "# # #    ",
        "# # #    ",
        "# #      ",
        "         ",
        "         ",
        "         ",
        "         ",
        "         "
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 8",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_cannon",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 4 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 4 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 3 0 0 0\n\tWall 3 4 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 2 1 Button\n\tFloor 2 3 Button\n\tFloor 4 1 PlayerButton\n\tBlock 5 2 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 5 6 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#########",
        "##      #",
        "##       ",
        "#       #",
        "# ##    #",
        "#  #    #",
        "# ##     ",
        "#  #    #",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448",
        "箱 2": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 9",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_walk_out_reposition_d",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 3 2 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 5 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 1 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 5 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 3 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 5 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 5 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 3 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 3 0 0 0\n\tWall 6 0 0 0 0\n\tWall 7 0 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 1 Button\n\tFloor 5 6 Button\n\tFloor 7 6 PlayerButton\n\tBlock 7 5 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#       #",
        "#        ",
        "#        ",
        "####     ",
        "###      ",
        "# # ##   ",
        "#    #   ",
        "# ####   ",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 10",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_off_wall",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 3 0 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 4 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 3 5 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 4 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tFloor 1 1 PlayerButton\n\tFloor 1 2 Button\n\tFloor 1 3 Button\n\tBlock 1 5 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "   ####",
        "   # ##",
        "     ##",
        "      #",
        "    ###",
        "       ",
        "       "
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 11",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_two_cannons_d",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 4 2 3 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 6 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 6 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 3 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 3 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 3 Button\n\tFloor 1 6 Button\n\tFloor 7 4 PlayerButton\n\tBlock 4 4 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 6 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 7 2 3 3 3 0.4 0.8 1 1 0 0 0 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "###     #",
        "###     #",
        "# #     #",
        "#       #",
        "###     #",
        "# #    ##",
        "#       #",
        "###    ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448",
        "箱 2": "#ffad33",
        "箱 3": "#33ff85"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 12",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "iexit_clone_peel_b",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 2 2 2 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 1 2 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 5 4 PlayerButton\n\tFloor 5 5 Button\n\tFloor 5 6 Button\n\tBlock 2 4 2 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 6 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 6 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 6 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 6 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 6 0 0 0\n\t\tWall 5 0 0 0 0\n\t\tWall 5 6 0 0 0\n\t\tWall 6 0 0 0 0\n\t\tWall 6 1 0 0 0\n\t\tWall 6 2 0 0 0\n\t\tWall 6 3 0 0 0\n\t\tWall 6 4 0 0 0\n\t\tWall 6 5 0 0 0\n\t\tWall 6 6 0 0 0\n\tBlock 4 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#########",
        "##     ##",
        "#      ##",
        "##     ##",
        "##     ##",
        "##     ##",
        "#      ##",
        "###    ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 2": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 13",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "inf_cannon_d",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 2 7 3 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 6 3 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 7 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 7 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 7 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 7 Button\n\tFloor 6 2 PlayerButton\n\tBlock 2 3 1 7 7 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 3 3 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tBlock 4 5 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#########",
        "#  ######",
        "##     ##",
        "###    ##",
        "#      ##",
        "#      ##",
        "#      ##",
        "#########",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 3": "#ed9448",
        "箱 2": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 14",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_round_corner_d",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 6 1 3 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 4 3 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 3 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 1 PlayerButton\n\tFloor 2 1 Button\n\tBlock 2 6 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 4 6 3 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tBlock 6 6 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#########",
        "#       #",
        "#       #",
        "#       #",
        "###     #",
        "##  #   #",
        "#  ##   #",
        "#  ### ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 2": "#ffad33",
        "箱 3": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 15",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_round_corner_2_d",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 11 11 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 2 3 1 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 2 7 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 3 3 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 9 3 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 0 9 0 0 0\n\tWall 0 10 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 9 0 0 0\n\tWall 1 10 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 9 0 0 0\n\tWall 2 10 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 9 0 0 0\n\tWall 3 10 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 10 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 9 0 0 0\n\tWall 5 10 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 6 9 0 0 0\n\tWall 6 10 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 7 9 0 0 0\n\tWall 7 10 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 8 0 0 0\n\tWall 8 9 0 0 0\n\tWall 8 10 0 0 0\n\tWall 9 0 0 0 0\n\tWall 9 1 0 0 0\n\tWall 9 2 0 0 0\n\tWall 9 3 0 0 0\n\tWall 9 4 0 0 0\n\tWall 9 5 0 0 0\n\tWall 9 6 0 0 0\n\tWall 9 8 0 0 0\n\tWall 9 9 0 0 0\n\tWall 9 10 0 0 0\n\tWall 10 0 0 0 0\n\tWall 10 1 0 0 0\n\tWall 10 2 0 0 0\n\tWall 10 3 0 0 0\n\tWall 10 4 0 0 0\n\tWall 10 5 0 0 0\n\tWall 10 6 0 0 0\n\tWall 10 7 0 0 0\n\tWall 10 8 0 0 0\n\tWall 10 9 0 0 0\n\tWall 10 10 0 0 0\n\tFloor 7 5 Button\n\tFloor 7 6 Button\n\tFloor 8 6 Button\n\tFloor 8 7 Button\n\tFloor 9 7 PlayerButton\n\tBlock 2 5 1 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tBlock 3 4 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 5 3 7 7 0.4 0.8 1 1 0 0 0 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "###########",
        "#### ######",
        "#     #####",
        "#     ##  #",
        "#     #  ##",
        "#       ###",
        "#     #####",
        "#     #####",
        "#     #####",
        "###########",
        "###########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 1": "#ed9448",
        "箱 3": "#33ff85"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 16",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "playerr_iexit_carousel_d",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 5 5 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 2 1 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 3 2 1 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 4 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 4 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 4 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 3 0 0 0\n\tWall 4 4 0 0 0\n\tBlock 1 3 1 9 9 0.9 1 0.7 1 0 1 1 0 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 8 4 0 0 0\n\t\tBlock 0 6 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\t\tBlock 6 8 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\t\tBlock 8 0 4 3 3 0.4 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 2 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 1 0 0 0\n\t\t\tWall 2 2 0 0 0\n\t\t\tFloor 1 1 PlayerButton\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#####",
        "#   #",
        "#   #",
        "#  ##",
        "#####"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 1": "#b3006b",
        "箱 2": "#ffad33",
        "箱 3": "#ffad33",
        "箱 4": "#33ff85"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 17",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "infexit_transfer_posseses",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 3 4 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 4 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 6 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 2 0 0 0\n\tWall 2 0 0 1 0\n\tWall 2 2 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 2 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 2 1 PlayerButton\n\tBlock 3 6 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#      ##",
        "#      ##",
        "#      ##",
        "#       #",
        "#       #",
        "#      ##",
        "#########",
        "## ######",
        "## ######"
      ],
      "rooms": {},
      "colors": {
        "root": "#ed9448"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限退出 18",
      "hint": "遇到无限退出循环时，会从对应层级的 ∞ 方块出来。∞ 只能向外退出。",
      "sourceFile": "inf_placeholder",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 13 13 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 3 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 8 3 2 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 9 6 2 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 0 9 0 0 0\n\tWall 0 10 0 0 0\n\tWall 0 11 0 0 0\n\tWall 0 12 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 9 0 0 0\n\tWall 1 10 0 0 0\n\tWall 1 11 0 0 0\n\tWall 1 12 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 3 0 0 0\n\tWall 2 9 0 0 0\n\tWall 2 10 0 0 0\n\tWall 2 11 0 0 0\n\tWall 2 12 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 9 0 0 0\n\tWall 3 10 0 0 0\n\tWall 3 11 0 0 0\n\tWall 3 12 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 3 0 0 0\n\tWall 4 9 0 0 0\n\tWall 4 10 0 0 0\n\tWall 4 11 0 0 0\n\tWall 4 12 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 3 0 0 0\n\tWall 5 4 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 6 0 0 0\n\tWall 5 7 0 0 0\n\tWall 5 8 0 0 0\n\tWall 5 9 0 0 0\n\tWall 5 10 0 0 0\n\tWall 5 11 0 0 0\n\tWall 5 12 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 9 0 0 0\n\tWall 6 10 0 0 0\n\tWall 6 11 0 0 0\n\tWall 6 12 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 9 0 0 0\n\tWall 7 10 0 0 0\n\tWall 7 11 0 0 0\n\tWall 7 12 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 10 0 0 0\n\tWall 8 11 0 0 0\n\tWall 8 12 0 0 0\n\tWall 9 0 0 0 0\n\tWall 9 1 0 0 0\n\tWall 9 2 0 0 0\n\tWall 9 3 0 0 0\n\tWall 9 9 0 0 0\n\tWall 9 10 0 0 0\n\tWall 9 11 0 0 0\n\tWall 9 12 0 0 0\n\tWall 10 0 0 0 0\n\tWall 10 1 0 0 0\n\tWall 10 2 0 0 0\n\tWall 10 3 0 0 0\n\tWall 10 9 0 0 0\n\tWall 10 10 0 0 0\n\tWall 10 11 0 0 0\n\tWall 10 12 0 0 0\n\tWall 11 0 0 0 0\n\tWall 11 1 0 0 0\n\tWall 11 2 0 0 0\n\tWall 11 3 0 0 0\n\tWall 11 4 0 0 0\n\tWall 11 5 0 0 0\n\tWall 11 7 0 0 0\n\tWall 11 8 0 0 0\n\tWall 11 9 0 0 0\n\tWall 11 10 0 0 0\n\tWall 11 11 0 0 0\n\tWall 11 12 0 0 0\n\tWall 12 0 0 0 0\n\tWall 12 1 0 0 0\n\tWall 12 2 0 0 0\n\tWall 12 3 0 0 0\n\tWall 12 4 0 0 0\n\tWall 12 5 0 0 0\n\tWall 12 6 0 0 0\n\tWall 12 7 0 0 0\n\tWall 12 8 0 0 0\n\tWall 12 9 0 0 0\n\tWall 12 10 0 0 0\n\tWall 12 11 0 0 0\n\tWall 12 12 0 0 0\n\tFloor 3 8 PlayerButton\n\tFloor 8 6 Button\n\tBlock 1 6 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 3 6 2 5 5 0.6 0.8 1 0.2 0 0 0 0 0 0 0\n\tBlock 7 6 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 8 9 4 3 3 0.4 0.8 1 0.2 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 11 6 5 5 5 0.1 0.8 1 0.2 0 0 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\t\tFloor 1 0 Button\n",
      "displayPalette": {
        "#3385ff": "#ed9448"
      },
      "rows": [
        "#############",
        "#############",
        "#############",
        "######## ####",
        "#    #     ##",
        "#    #     ##",
        "#    #      #",
        "#    #     ##",
        "#    #     ##",
        "### #### ####",
        "#############",
        "#############",
        "#############"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 2": "#ed9448",
        "箱 3": "#ffad33",
        "箱 4": "#33ff85",
        "箱 5": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    }
  ],
  "infiniteEnter": [
    {
      "title": "无限进入 1",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "ienter_just_ienter",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 2 1 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 4 2 1 0 0 1 0 1 0 0 0 0 1 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 5 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 2 4 1 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 4 2 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 4 2 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tFloor 2 2 PlayerButton\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#### ##",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 2": "#808080",
        "箱 1": "#3385ff",
        "空间 42": "#808080",
        "ε 2": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 2",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "ienter_clone_setup_0",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 3 3 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 2 1 1 0 0 1 0 3 0 0 0 0 1 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 1 1 3 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 3 1 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 4 4 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 5 1 1 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tFloor 2 2 PlayerButton\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 2": "#808080",
        "箱 3": "#3385ff",
        "箱 4": "#ffad33",
        "空间 53": "#808080",
        "ε 1": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 3",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "ienter_send_block",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 3 1 1 1 0 0 1 0 4 0 0 0 0 1 0\n\tRef 4 5 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 4 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 1 1 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 2 1 1 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tFloor 2 3 PlayerButton\n\t\tFloor 3 0 Button\n\tBlock 3 3 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 5 4 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "###   #",
        "#     #",
        "#     #",
        "#    ##",
        "#    ##",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 1": "#808080",
        "空间 34": "#808080",
        "ε 1": "#3385ff",
        "箱 3": "#ffad33",
        "箱 4": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 4",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "ienter_clone_setup",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 4 2 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 1 2 1 0 0 1 0 1 0 0 0 0 1 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 2 1 1 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 2 4 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 3 3 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 1 2 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tFloor 2 2 PlayerButton\n\tBlock 4 4 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 2": "#808080",
        "箱 1": "#3385ff",
        "箱 5": "#ffad33",
        "空间 69": "#808080",
        "ε 2": "#3385ff",
        "箱 4": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 5",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "ienter_clone_setup_alt",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 4 1 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 1 2 1 0 0 1 0 1 0 0 0 0 1 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 2 2 1 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 2 4 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 3 3 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 4 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 2 2 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tFloor 2 2 PlayerButton\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 2": "#808080",
        "箱 1": "#3385ff",
        "箱 5": "#ffad33",
        "箱 4": "#ffad33",
        "空间 86": "#808080",
        "ε 2": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 6",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "inf_zone_rescue",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 3 1 1 0 0 1 0 4 0 0 0 0 1 0\n\tRef 2 4 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 4 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tFloor 5 1 PlayerButton\n\tFloor 5 2 Button\n\tBlock 1 2 1 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 3 2 0 0 0\n\t\tBlock 5 6 2 3 3 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 1 2 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 1 0 0 0\n\t\t\tWall 2 2 0 0 0\n\tBlock 3 1 4 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 3 0 0 0\n\tBlock 3 5 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "### # #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 1": "#808080",
        "空间 32": "#808080",
        "ε 1": "#3385ff",
        "箱 2": "#ffad33",
        "箱 4": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 7",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_poswall_setup",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 2 4 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 4 2 1 0 0 1 0 1 0 0 0 0 1 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 2 0 1 0\n\tWall 4 4 1 1 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 1 1 1 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tBlock 5 5 2 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 3 3 0 0 0\n\t\tFloor 4 3 PlayerButton\n\t\tBlock 2 3 3 5 5 0.1 0.8 1 1 0 0 1 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#     #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 2": "#808080",
        "箱 1": "#3385ff",
        "空间 31": "#808080",
        "ε 2": "#3385ff",
        "箱 3": "#ffad33"
      },
      "playerColor": "#cccccc",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 8",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_peel_0",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 4 2 1 1 0 0 1 0 2 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 5 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 4 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tFloor 1 4 PlayerButton\n\tFloor 1 5 Button\n\tBlock 1 1 2 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tRef 2 1 2 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 2 4 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 1 1 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#  # ##",
        "#    ##",
        "#     #",
        "#  # ##",
        "#  # ##",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 2": "#3385ff",
        "空间 44": "#808080",
        "ε 1": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 9",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_peel",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 5 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 2 2 1 0 0 1 0 1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 4 4 Button\n\tFloor 4 6 PlayerButton\n\tBlock 1 7 1 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 1 1 0 0 0\n\tBlock 2 2 2 3 3 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 4 5 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "#     ###",
        "#      ##",
        "#      ##",
        "#       #",
        "#      ##",
        "##     ##",
        "###### ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 1": "#3385ff",
        "空间 50": "#808080",
        "ε 2": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 10",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "inf_eat",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 3 1 1 0 0 1 0 4 0 0 0 0 0 0\n\tRef 4 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tBlock 2 3 1 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 3 3 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 3 5 7 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 4 5 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 3 4 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 5 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 7 7 6 3 3 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tFloor 1 1 PlayerButton\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "##      #",
        "##      #",
        "##      #",
        "##     ##",
        "#      ##",
        "##     ##",
        "##     ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 45": "#808080",
        "ε 1": "#3385ff",
        "箱 7": "#ffad33",
        "箱 2": "#ffad33",
        "箱 4": "#3385ff",
        "箱 5": "#ffad33",
        "箱 6": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 11",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_pick_corner_v2",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 3 1 3 1 0 0 1 0 1 0 0 0 0 0 0\n\tRef 5 6 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 3 4 PlayerButton\n\tBlock 2 3 3 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tRef 1 1 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tFloor 2 3 Button\n\t\tFloor 3 3 Button\n\t\tFloor 4 3 Button\n\t\tBlock 0 3 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\t\tBlock 3 0 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\t\tBlock 3 6 6 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\t\tBlock 6 3 7 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\tBlock 3 6 1 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 1 1 0 0 0\n\tBlock 5 4 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "##     ##",
        "##     ##",
        "##     ##",
        "##     ##",
        "##     ##",
        "###### ##",
        "### #####",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 57": "#808080",
        "ε 3": "#3385ff",
        "箱 4": "#ffad33",
        "箱 5": "#ffad33",
        "箱 6": "#ffad33",
        "箱 7": "#ffad33",
        "箱 1": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 12",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_first_2",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 6 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 2 2 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 7 2 1 0 0 1 0 0 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 2 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 7 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 5 5 PlayerButton\n\tBlock 4 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 6 7 2 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 0 5 0 0 0\n\t\tWall 0 6 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 1 5 0 0 0\n\t\tWall 1 6 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 2 5 0 0 0\n\t\tWall 2 6 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 5 0 0 0\n\t\tWall 4 6 0 0 0\n\t\tWall 5 0 0 0 0\n\t\tWall 5 2 0 0 0\n\t\tWall 5 4 0 0 0\n\t\tWall 5 5 0 0 0\n\t\tWall 5 6 0 0 0\n\t\tWall 6 0 0 0 0\n\t\tWall 6 4 0 0 0\n\t\tWall 6 5 0 0 0\n\t\tWall 6 6 0 0 0\n\t\tFloor 4 2 Button\n\t\tBlock 6 2 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#      ##",
        "#   #   #",
        "#        ",
        "#        ",
        "#      # ",
        "#        ",
        "##       ",
        "###      ",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 30": "#808080",
        "ε 2": "#3385ff",
        "箱 3": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 13",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_line",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 4 7 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 1 5 1 0 0 1 0 0 0 0 0 0 0 0\n\tRef 7 5 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 4 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 7 2 PlayerButton\n\tBlock 2 1 1 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 2 7 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 3 4 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 4 1 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 5 1 5 3 3 0.6 0.8 1 1 0 0 0 0 0 1 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "        #",
        "        #",
        "        #",
        "    #  ##",
        "      ###",
        "      # #",
        "      # #",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "箱 1": "#ffad33",
        "箱 2": "#ffad33",
        "箱 4": "#ffad33",
        "空间 87": "#808080",
        "ε 5": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 14",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_line_both_sides",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 2 1 1 1 0 0 1 0 0 0 0 0 0 0 0\n\tRef 5 1 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 6 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 1 PlayerButton\n\tBlock 0 3 1 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 2 4 0 0 0\n\tBlock 1 6 4 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 3 4 2 3 3 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 3 6 5 3 3 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 5 4 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "         ",
        "         ",
        "         ",
        "  #   #  ",
        "         ",
        "####     ",
        "#  #   ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 32": "#808080",
        "ε 1": "#3385ff",
        "箱 2": "#ffad33",
        "箱 5": "#ffad33",
        "箱 3": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 15",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "ienter_ref_setups",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 3 3 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 3 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 7 1 1 0 0 1 0 0 0 0 0 0 0 0\n\tWall 1 4 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 7 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 3 4 Button\n\tFloor 4 3 PlayerButton\n\tFloor 4 4 Button\n\tFloor 5 4 Button\n\tBlock 4 5 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 5 7 1 9 9 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tRef 6 8 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 2 6 0 0 0\n\t\tWall 2 7 0 0 0\n\t\tWall 2 8 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 6 0 0 0\n\t\tWall 4 6 0 0 0\n\t\tWall 5 1 0 0 0\n\t\tWall 5 6 0 0 0\n\t\tWall 6 1 0 0 0\n\t\tWall 6 2 0 0 0\n\t\tWall 6 3 0 0 0\n\t\tWall 6 4 0 0 0\n\t\tWall 6 5 0 0 0\n\t\tWall 6 6 0 0 0\n\t\tWall 7 6 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "      ###",
        "    #  ##",
        "      ###",
        "         ",
        " #     # ",
        "         ",
        "         ",
        "    #    ",
        "         "
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 17": "#808080",
        "ε 1": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 16",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "infenter_toggle",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 1 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 1 6 1 1 0 0 1 0 0 0 0 0 0 0 0\n\tRef 3 1 0 1 0 0 0 0 -1 0 0 0 0 1 0\n\tRef 4 6 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 3 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 3 0 1 0\n\tWall 6 6 0 0 0\n\tWall 6 7 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 6 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tFloor 7 7 PlayerButton\n\tFloor 7 8 Button\n\tBlock 1 7 1 3 3 0.6 0.8 1 1 0 0 0 0 0 1 0\n\tBlock 5 1 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "###      ",
        "# #   # #",
        "# #   ###",
        "# #     #",
        "# #     #",
        "#   #   #",
        "# #     #",
        "# #     #",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 3": "#808080",
        "空间 43": "#808080",
        "ε 1": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 17",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "iboth_ref_easy_d",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 2 2 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 1 1 1 0 0 1 0 0 0 0 0 0 0 0\n\tRef 6 3 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 4 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 4 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 4 0 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 2 6 Button\n\tFloor 3 6 Button\n\tFloor 4 6 PlayerButton\n\tBlock 4 2 1 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 4 4 0 0 0\n\t\tBlock 1 2 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\tBlock 4 4 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "       ##",
        "       ##",
        "       ##",
        "       ##",
        " #      #",
        "       ##",
        "      ###",
        "#### ####",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 37": "#808080",
        "ε 1": "#3385ff",
        "箱 2": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 18",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "iboth_ref_peel_d_v2",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 11 11 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 2 1 1 0 0 1 0 0 0 0 0 0 0 0\n\tRef 2 9 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 8 9 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 8 0 0 0\n\tWall 0 9 0 0 0\n\tWall 0 10 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 8 0 0 0\n\tWall 1 10 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 8 0 0 0\n\tWall 2 10 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 9 0 0 0\n\tWall 8 8 0 0 0\n\tWall 8 10 0 0 0\n\tWall 9 0 0 0 0\n\tWall 9 5 0 0 0\n\tWall 9 8 0 0 0\n\tWall 9 10 0 0 0\n\tWall 10 0 0 0 0\n\tWall 10 1 0 0 0\n\tWall 10 8 0 0 0\n\tWall 10 9 0 0 0\n\tWall 10 10 0 0 0\n\tFloor 4 5 Button\n\tFloor 5 4 PlayerButton\n\tFloor 5 5 Button\n\tFloor 5 6 Button\n\tFloor 6 5 Button\n\tBlock 1 1 1 3 3 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\tBlock 5 3 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 9 1 3 11 11 0.4 0.8 1 1 0 0 0 0 0 0 0\n\t\tRef 0 9 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 0 6 0 0 0\n\t\tWall 0 7 0 0 0\n\t\tWall 0 8 0 0 0\n\t\tWall 0 10 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 1 6 0 0 0\n\t\tWall 1 7 0 0 0\n\t\tWall 1 8 0 0 0\n\t\tWall 1 10 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 2 5 0 0 0\n\t\tWall 2 6 0 0 0\n\t\tWall 2 7 0 0 0\n\t\tWall 2 8 0 0 0\n\t\tWall 2 10 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 2 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 3 5 0 0 0\n\t\tWall 3 6 0 0 0\n\t\tWall 3 7 0 0 0\n\t\tWall 3 8 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\t\tWall 4 5 0 0 0\n\t\tWall 4 6 0 0 0\n\t\tWall 4 7 0 0 0\n\t\tWall 4 8 0 0 0\n\t\tWall 4 9 0 0 0\n\t\tWall 4 10 0 0 0\n\t\tWall 5 0 0 0 0\n\t\tWall 5 1 0 0 0\n\t\tWall 5 2 0 0 0\n\t\tWall 5 3 0 0 0\n\t\tWall 5 4 0 0 0\n\t\tWall 5 5 0 0 0\n\t\tWall 5 6 0 0 0\n\t\tWall 5 7 0 0 0\n\t\tWall 5 8 0 0 0\n\t\tWall 6 0 0 0 0\n\t\tWall 6 1 0 0 0\n\t\tWall 6 2 0 0 0\n\t\tWall 6 3 0 0 0\n\t\tWall 6 4 0 0 0\n\t\tWall 6 5 0 0 0\n\t\tWall 6 6 0 0 0\n\t\tWall 6 7 0 0 0\n\t\tWall 6 8 0 0 0\n\t\tWall 6 9 0 0 0\n\t\tWall 6 10 0 0 0\n\t\tWall 7 0 0 0 0\n\t\tWall 7 1 0 0 0\n\t\tWall 7 2 0 0 0\n\t\tWall 7 3 0 0 0\n\t\tWall 7 4 0 0 0\n\t\tWall 7 5 0 0 0\n\t\tWall 7 6 0 0 0\n\t\tWall 7 7 0 0 0\n\t\tWall 7 8 0 0 0\n\t\tWall 7 9 0 0 0\n\t\tWall 7 10 0 0 0\n\t\tWall 8 0 0 0 0\n\t\tWall 8 1 0 0 0\n\t\tWall 8 2 0 0 0\n\t\tWall 8 3 0 0 0\n\t\tWall 8 4 0 0 0\n\t\tWall 8 5 0 0 0\n\t\tWall 8 6 0 0 0\n\t\tWall 8 7 0 0 0\n\t\tWall 8 8 0 0 0\n\t\tWall 8 9 0 0 0\n\t\tWall 8 10 0 0 0\n\t\tWall 9 0 0 0 0\n\t\tWall 9 1 0 0 0\n\t\tWall 9 2 0 0 0\n\t\tWall 9 3 0 0 0\n\t\tWall 9 4 0 0 0\n\t\tWall 9 5 0 0 0\n\t\tWall 9 6 0 0 0\n\t\tWall 9 7 0 0 0\n\t\tWall 9 8 0 0 0\n\t\tWall 9 9 0 0 0\n\t\tWall 9 10 0 0 0\n\t\tWall 10 0 0 0 0\n\t\tWall 10 1 0 0 0\n\t\tWall 10 2 0 0 0\n\t\tWall 10 3 0 0 0\n\t\tWall 10 4 0 0 0\n\t\tWall 10 5 0 0 0\n\t\tWall 10 6 0 0 0\n\t\tWall 10 7 0 0 0\n\t\tWall 10 8 0 0 0\n\t\tWall 10 9 0 0 0\n\t\tWall 10 10 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "###     ###",
        "#    #    #",
        "###     ###",
        "           ",
        "           ",
        " #       # ",
        "           ",
        "           ",
        "# #        ",
        "# #  #    #",
        "###      ##"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 32": "#808080",
        "ε 1": "#3385ff",
        "箱 3": "#33ff85"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 19",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "iboth_peel",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 2 1 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 7 1 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 2 2 1 0 0 1 0 1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 4 Button\n\tFloor 4 4 PlayerButton\n\tFloor 7 4 Button\n\tBlock 3 7 1 5 5 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 2 1 0 0 0\n\tBlock 4 5 3 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 7 1 2 3 3 0.6 0.8 1 1 0 0 0 0 0 1 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "##     ##",
        "##     ##",
        "##     ##",
        "# #   # #",
        "#       #",
        "# ##### #",
        "# ##### #",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 1": "#3385ff",
        "空间 57": "#808080",
        "ε 2": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "无限进入 20",
      "hint": "遇到无限进入循环时，会进入对应的 ε 房间。预放的 ε 房间与对应循环绑定。",
      "sourceFile": "playerr_ienter",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 7 2 5 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 3 5 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 6 2 1 0 0 1 0 5 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 3 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 3 0 0 0\n\tWall 5 4 0 0 0\n\tWall 5 5 0 0 0\n\tWall 5 6 0 0 0\n\tWall 5 7 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 5 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 7 7 PlayerButton\n\tBlock 1 2 6 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 1 5 4 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 1 7 1 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 3 7 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 4 2 5 7 7 0.9 1 0.7 1 0 1 1 0 0 0 0\n\t\tWall 3 3 0 0 0\n\tBlock 4 5 7 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\tBlock 7 4 2 3 3 0.9 1 0.7 1 0 0 0 0 0 1 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "#    ## #",
        "#    ## #",
        "#    ####",
        "#    #  #",
        "##  ##  #",
        "#       #",
        "#   ##  #",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 6": "#ffad33",
        "箱 4": "#ffad33",
        "箱 1": "#ffad33",
        "箱 3": "#ffad33",
        "箱 5": "#b3006b",
        "箱 7": "#ffad33",
        "空间 136": "#808080",
        "ε 2": "#b3006b"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    }
  ],
  "multiInfinite": [
    {
      "title": "多重无限 1",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_intro_0_zone",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 4 3 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 8 3 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 3 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 5 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 3 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 3 0 0 0\n\tWall 3 6 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 6 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 1 0 0 0\n\tWall 5 4 0 0 0\n\tWall 5 6 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 6 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 3 7 PlayerButton\n\tBlock 1 2 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "###      ",
        "######## ",
        "###      ",
        "###  ### ",
        "####  ## ",
        "#  #  ###",
        "#  ######",
        "#        "
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 2",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_intro_0",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 5 0 0 1 1 0 0 -1 0 0 0 0 0 0\n\tRef 5 2 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 4 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 4 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 5 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 6 0 0 0\n\tFloor 3 5 PlayerButton\n\tBlock 2 2 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#   #  ",
        "####   ",
        "#      ",
        "#      ",
        "#      ",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 3",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_intro",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 6 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 2 0 0 1 1 0 0 -1 0 0 0 0 0 0\n\tRef 7 6 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 1 0 0 0\n\tWall 3 2 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 1 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 3 5 Button\n\tFloor 4 5 PlayerButton\n\tFloor 5 5 Button\n\tBlock 4 6 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#       #",
        "#       #",
        "#       #",
        "#       #",
        "#       #",
        "#       #",
        "#  #    #",
        "#########",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 4",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_peel",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 2 1 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 1 0 0 1 1 0 0 -1 0 0 0 0 0 0\n\tRef 7 6 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 2 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 2 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 2 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 6 Button\n\tFloor 2 5 PlayerButton\n\tFloor 2 6 Button\n\tFloor 3 6 Button\n\tBlock 4 4 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "      ###",
        "      # #",
        "      # #",
        "         ",
        "         ",
        "         ",
        "###   ###",
        "#       #",
        "###   ###"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 5",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_line",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 4 4 0 0 1 1 0 0 -1 0 0 0 0 0 0\n\tRef 4 6 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 4 0 0 1 2 0 0 -1 0 0 0 0 0 0\n\tRef 6 6 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 3 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 7 0 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 1 Button\n\tFloor 1 2 Button\n\tFloor 1 3 Button\n\tFloor 1 4 Button\n\tFloor 1 5 PlayerButton\n\tBlock 5 5 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "###     #",
        "###     #",
        "###     #",
        "# #     #",
        "# #     #",
        "# #     #",
        "# #     #",
        "#       #",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 6",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_pack",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 5 0 0 1 2 0 0 -1 0 0 0 0 0 0\n\tRef 4 3 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 3 0 0 1 1 0 0 -1 0 0 0 0 0 0\n\tRef 6 5 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 1 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 3 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 5 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 7 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tFloor 1 2 PlayerButton\n\tBlock 4 5 1 5 5 0.4 0.8 1 1 0 0 0 0 0 0 0\n\tBlock 5 7 2 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "###   ###",
        "###     #",
        "# #     #",
        "# #     #",
        "# #     #",
        "# #     #",
        "###     #",
        "#### ####"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "箱 1": "#33ff85"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 7",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iiexit_round_corners",
      "challenge": true,
      "native": "version 4\n#\nBlock -1 -1 0 11 11 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 3 7 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 3 9 0 0 1 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 9 0 0 1 1 0 0 -1 0 0 0 0 0 0\n\tRef 7 7 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 9 0 0 1 2 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 0 9 0 0 0\n\tWall 0 10 0 0 0\n\tWall 1 0 0 0 0\n\tWall 2 0 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 4 0 0 0\n\tWall 7 5 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 5 0 0 0\n\tWall 9 0 0 0 0\n\tWall 9 1 0 0 0\n\tWall 9 2 0 0 0\n\tWall 9 3 0 0 0\n\tWall 9 5 0 0 0\n\tWall 10 0 0 0 0\n\tWall 10 1 0 0 0\n\tWall 10 2 0 0 0\n\tWall 10 3 0 0 0\n\tWall 10 4 0 0 0\n\tWall 10 5 0 0 0\n\tFloor 1 1 PlayerButton\n\tFloor 7 2 Button\n\tFloor 7 3 Button\n\tFloor 8 3 Button\n\tFloor 8 4 Button\n\tFloor 9 4 Button\n\tBlock 5 7 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#          ",
        "#          ",
        "#          ",
        "#          ",
        "#          ",
        "#     #####",
        "#     ##  #",
        "#     #  ##",
        "#       ###",
        "#     #####",
        "###########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 8",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iienter",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 1 4 1 0 0 1 2 0 0 0 0 0 0 0\n\tRef 1 3 2 1 0 0 1 1 0 0 0 0 0 0 0\n\tRef 1 5 1 1 0 0 1 0 0 0 0 0 0 0 0\n\tRef 5 1 0 1 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 6 5 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 7 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tBlock 2 1 4 3 3 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tFloor 0 0 PlayerButton\n\tBlock 2 3 2 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tRef 1 0 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 5 2 0 0 0\n\t\tWall 5 3 0 0 0\n\t\tWall 5 4 0 0 0\n\t\tWall 6 2 0 0 0\n\t\tWall 6 4 0 0 0\n\t\tBlock 3 0 3 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\tBlock 2 5 1 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tRef 3 3 0 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 3 5 0 0 0\n\t\tWall 5 2 0 0 0\n\t\tWall 5 3 0 0 0\n\t\tWall 5 4 0 0 0\n\t\tWall 6 2 0 0 0\n\t\tWall 6 4 0 0 0\n\tBlock 4 5 5 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#       #",
        "#   #   #",
        "##      #",
        "#       #",
        "##      #",
        "#       #",
        "##      #",
        "#     ###",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "空间 37": "#808080",
        "ε2 4": "#3385ff",
        "空间 43": "#808080",
        "ε1 2": "#3385ff",
        "箱 3": "#ffad33",
        "空间 69": "#808080",
        "ε 1": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 9",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iienter_bookmark_lite",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 7 7 0.6 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 1 3 1 0 0 1 0 2 0 0 0 0 0 0\n\tRef 3 1 4 1 0 0 1 1 2 0 0 0 0 0 0\n\tRef 5 1 6 1 0 0 1 2 2 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 6 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 1 0 0 0\n\tWall 2 6 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 6 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 1 0 0 0\n\tWall 4 5 0 0 0\n\tWall 4 6 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 3 0 0 0\n\tWall 5 6 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 1 0 0 0\n\tWall 6 2 0 0 0\n\tWall 6 3 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tBlock 1 2 3 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tRef 1 0 2 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tFloor 0 2 PlayerButton\n\t\tFloor 2 4 Button\n\tBlock 3 2 4 7 7 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tRef 1 0 2 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 1 3 0 0 0\n\t\tWall 2 3 0 0 0\n\t\tWall 3 1 0 0 0\n\t\tWall 3 3 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 5 3 0 0 0\n\t\tWall 6 1 0 0 0\n\t\tBlock 3 4 5 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\tBlock 3 3 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 5 2 6 5 5 0.6 0.8 1 1 0 0 0 0 0 1 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tFloor 4 0 Button\n\t\tBlock 3 0 7 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 3 0 0 0\n\t\t\tWall 0 4 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 4 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 4 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 4 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 1 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 3 0 0 0\n\t\t\tWall 4 4 0 0 0\n\tBlock 5 5 2 3 3 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\tRef 1 0 2 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 1 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#######",
        "#   # #",
        "#     #",
        "#    ##",
        "#     #",
        "# # # #",
        "#######"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "空间 32": "#808080",
        "ε 3": "#3385ff",
        "空间 39": "#808080",
        "ε1 4": "#3385ff",
        "箱 5": "#ffad33",
        "空间 68": "#808080",
        "ε2 6": "#3385ff",
        "箱 7": "#ffad33",
        "箱 2": "#3385ff"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 10",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iienter_hungry",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 9 9 0 0 0.8 1 0 0 0 0 0 0 0\n\tRef 1 1 7 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 2 1 7 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 3 1 7 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 4 1 7 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 5 1 7 0 0 0 0 0 -1 0 0 0 0 0 0\n\tRef 7 2 13 1 0 0 1 4 7 0 0 0 0 0 0\n\tRef 7 4 11 1 0 0 1 3 7 0 0 0 0 0 0\n\tRef 7 5 12 1 0 0 1 2 7 0 0 0 0 0 0\n\tRef 7 6 10 1 0 0 1 1 7 0 0 0 0 0 0\n\tRef 7 7 9 1 0 0 1 0 7 0 0 0 0 0 0\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 1 0 0 0 0\n\tWall 1 2 0 0 0\n\tWall 1 4 0 0 0\n\tWall 1 6 0 0 0\n\tWall 1 7 0 0 0\n\tWall 1 8 0 0 0\n\tWall 2 0 0 0 0\n\tWall 2 2 0 0 0\n\tWall 2 4 0 0 0\n\tWall 2 6 0 0 0\n\tWall 2 7 0 0 0\n\tWall 2 8 0 0 0\n\tWall 3 0 0 0 0\n\tWall 3 2 0 0 0\n\tWall 3 4 0 0 0\n\tWall 3 6 0 0 0\n\tWall 3 8 0 0 0\n\tWall 4 0 0 0 0\n\tWall 4 2 0 0 0\n\tWall 4 8 0 0 0\n\tWall 5 0 0 0 0\n\tWall 5 2 0 0 0\n\tWall 5 8 0 0 0\n\tWall 6 0 0 0 0\n\tWall 6 4 0 0 0\n\tWall 6 5 0 0 0\n\tWall 6 6 0 0 0\n\tWall 6 7 0 0 0\n\tWall 6 8 0 0 0\n\tWall 7 0 0 0 0\n\tWall 7 1 0 0 0\n\tWall 7 3 0 0 0\n\tWall 7 8 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 8 3 0 0 0\n\tWall 8 4 0 0 0\n\tWall 8 5 0 0 0\n\tWall 8 6 0 0 0\n\tWall 8 7 0 0 0\n\tWall 8 8 0 0 0\n\tBlock 1 3 4 5 5 0.1 0.8 1 1 1 0 0 0 0 0 0\n\tBlock 1 5 2 5 5 0.1 0.8 1 1 1 0 0 0 0 0 0\n\tBlock 2 3 1 5 5 0.1 0.8 1 1 1 0 0 0 0 0 0\n\tBlock 2 5 3 5 5 0.1 0.8 1 1 1 0 0 0 0 0 0\n\tBlock 3 3 5 5 5 0.1 0.8 1 1 1 0 0 0 0 0 0\n\tBlock 3 5 6 5 5 0.1 0.8 1 1 1 0 0 0 0 0 0\n\tBlock 3 7 8 3 3 0.4 0.8 1 1 0 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 1 2 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 1 0 0 0\n\t\tWall 2 2 0 0 0\n\t\tFloor 1 1 PlayerButton\n\tBlock 4 3 13 3 3 0.9 1 0.7 1 0 0 0 0 0 1 0\n\tBlock 4 4 11 3 3 0.9 1 0.7 1 0 0 0 0 0 1 0\n\tBlock 4 5 12 3 3 0.9 1 0.7 1 0 0 0 0 0 1 0\n\t\tWall 1 1 0 0 0\n\t\tWall 2 1 0 0 0\n\tBlock 4 6 10 3 3 0.9 1 0.7 1 0 0 0 0 0 1 0\n\tBlock 4 7 9 3 3 0.9 1 0.7 1 0 0 0 0 0 1 0\n\t\tWall 2 1 0 0 0\n\tBlock 5 4 7 3 3 0.9 1 0.7 1 0 1 1 0 0 0 0\n\t\tWall 2 1 0 0 0\n",
      "displayPalette": {},
      "rows": [
        "#########",
        "###   # #",
        "####  # #",
        "#     # #",
        "####  # #",
        "#      ##",
        "######  #",
        "#      ##",
        "#########"
      ],
      "rooms": {},
      "colors": {
        "root": "#cccccc",
        "箱 8": "#33ff85",
        "空间 76": "#808080",
        "ε4 13": "#b3006b",
        "空间 78": "#808080",
        "ε3 11": "#b3006b",
        "空间 80": "#808080",
        "ε2 12": "#b3006b",
        "空间 84": "#808080",
        "ε1 10": "#b3006b",
        "空间 86": "#808080",
        "ε 9": "#b3006b",
        "箱 7": "#b3006b"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    },
    {
      "title": "多重无限 11",
      "hint": "∞ 与 ε 可以有多重层级。同一循环重复进出时，会对应不同层级的无限方块。",
      "sourceFile": "iii",
      "challenge": false,
      "native": "version 4\n#\nBlock -1 -1 0 13 13 0.6 0.8 1 1 0 0 0 0 0 0 0\n\tRef 1 10 0 1 0 0 0 0 -1 0 0 0 0 0 13\n\tRef 2 10 0 0 1 0 0 0 -1 0 0 0 0 0 13\n\tRef 3 10 0 0 1 1 0 0 -1 0 0 0 0 0 13\n\tRef 4 10 0 0 1 2 0 0 -1 0 0 0 0 0 13\n\tRef 5 10 0 0 1 3 0 0 -1 0 0 0 0 0 13\n\tRef 6 10 0 0 1 4 0 0 -1 0 0 0 0 0 13\n\tRef 7 10 0 0 1 5 0 0 -1 0 0 0 0 0 13\n\tRef 8 10 0 0 1 6 0 0 -1 0 0 0 0 0 13\n\tRef 9 10 0 0 1 7 0 0 -1 0 0 0 0 0 13\n\tRef 10 10 0 0 1 8 0 0 -1 0 0 0 0 0 13\n\tWall 0 0 0 0 0\n\tWall 0 1 0 0 0\n\tWall 0 2 0 0 0\n\tWall 0 3 0 0 0\n\tWall 0 4 0 0 0\n\tWall 0 5 0 0 0\n\tWall 0 6 0 0 0\n\tWall 0 7 0 0 0\n\tWall 0 8 0 0 0\n\tWall 0 9 0 0 0\n\tWall 0 10 0 0 0\n\tWall 0 11 0 0 0\n\tWall 0 12 0 0 0\n\tWall 1 0 0 0 0\n\tWall 2 0 0 0 0\n\tWall 3 0 0 0 0\n\tWall 4 0 0 0 0\n\tWall 5 0 0 0 0\n\tWall 6 0 0 0 0\n\tWall 7 0 0 0 0\n\tWall 8 0 0 0 0\n\tWall 8 1 0 0 0\n\tWall 8 2 0 0 0\n\tWall 9 0 0 0 0\n\tWall 9 2 0 0 0\n\tWall 10 0 0 0 0\n\tWall 10 1 0 0 0\n\tWall 10 2 0 0 0\n\tWall 11 0 0 0 0\n\tWall 11 2 0 0 0\n\tWall 12 0 0 0 0\n\tWall 12 1 0 0 0\n\tWall 12 2 0 0 0\n\tWall 12 3 0 0 0\n\tWall 12 4 0 0 0\n\tWall 12 5 0 0 0\n\tWall 12 6 0 0 0\n\tWall 12 7 0 0 0\n\tWall 12 8 0 0 0\n\tWall 12 9 0 0 0\n\tWall 12 10 0 0 0\n\tWall 12 11 0 0 0\n\tWall 12 12 0 0 0\n\tBlock 6 8 1 5 5 0.9 1 0.7 1 1 1 1 0 0 0 0\n\tBlock 9 1 2 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tRef 1 1 0 0 1 9 0 0 -1 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\t\tBlock 3 3 3 13 13 0.6 0.8 1 1 0 0 0 0 0 0 0\n\t\t\tRef 1 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 2 1 9 1 0 0 1 0 4 0 0 0 0 0 0\n\t\t\tRef 2 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 3 1 6 1 0 0 1 1 4 0 0 0 0 0 0\n\t\t\tRef 3 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 4 1 7 1 0 0 1 2 4 0 0 0 0 0 0\n\t\t\tRef 4 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 5 1 8 1 0 0 1 3 4 0 0 0 0 0 0\n\t\t\tRef 5 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 6 1 5 1 0 0 1 4 4 0 0 0 0 0 0\n\t\t\tRef 6 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 7 1 10 1 0 0 1 5 4 0 0 0 0 0 0\n\t\t\tRef 7 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 8 1 11 1 0 0 1 6 4 0 0 0 0 0 0\n\t\t\tRef 8 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 9 1 13 1 0 0 1 7 4 0 0 0 0 0 0\n\t\t\tRef 9 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tRef 10 1 12 1 0 0 1 8 4 0 0 0 0 0 0\n\t\t\tRef 10 3 4 0 0 0 0 0 -1 0 0 0 0 0 0\n\t\t\tWall 0 0 0 0 0\n\t\t\tWall 0 1 0 0 0\n\t\t\tWall 0 2 0 0 0\n\t\t\tWall 0 5 0 0 0\n\t\t\tWall 0 7 0 0 0\n\t\t\tWall 0 8 0 0 0\n\t\t\tWall 0 9 0 0 0\n\t\t\tWall 0 10 0 0 0\n\t\t\tWall 0 11 0 0 0\n\t\t\tWall 0 12 0 0 0\n\t\t\tWall 1 0 0 0 0\n\t\t\tWall 1 1 0 0 0\n\t\t\tWall 1 2 0 0 0\n\t\t\tWall 1 5 0 0 0\n\t\t\tWall 1 7 0 0 0\n\t\t\tWall 1 8 0 0 0\n\t\t\tWall 1 9 0 0 0\n\t\t\tWall 1 10 0 0 0\n\t\t\tWall 1 11 0 0 0\n\t\t\tWall 1 12 0 0 0\n\t\t\tWall 2 0 0 0 0\n\t\t\tWall 2 2 0 0 0\n\t\t\tWall 2 5 0 0 0\n\t\t\tWall 2 7 0 0 0\n\t\t\tWall 2 8 0 0 0\n\t\t\tWall 2 9 0 0 0\n\t\t\tWall 2 10 0 0 0\n\t\t\tWall 2 11 0 0 0\n\t\t\tWall 2 12 0 0 0\n\t\t\tWall 3 0 0 0 0\n\t\t\tWall 3 2 0 0 0\n\t\t\tWall 3 5 0 0 0\n\t\t\tWall 3 7 0 0 0\n\t\t\tWall 3 8 0 0 0\n\t\t\tWall 3 9 0 0 0\n\t\t\tWall 3 10 0 0 0\n\t\t\tWall 3 11 0 0 0\n\t\t\tWall 3 12 0 0 0\n\t\t\tWall 4 0 0 0 0\n\t\t\tWall 4 2 0 0 0\n\t\t\tWall 4 5 0 0 0\n\t\t\tWall 4 7 0 0 0\n\t\t\tWall 4 8 0 0 0\n\t\t\tWall 4 9 0 0 0\n\t\t\tWall 4 10 0 0 0\n\t\t\tWall 4 11 0 0 0\n\t\t\tWall 4 12 0 0 0\n\t\t\tWall 5 0 0 0 0\n\t\t\tWall 5 2 0 0 0\n\t\t\tWall 5 5 0 0 0\n\t\t\tWall 5 7 0 0 0\n\t\t\tWall 5 8 0 0 0\n\t\t\tWall 5 9 0 0 0\n\t\t\tWall 5 10 0 0 0\n\t\t\tWall 5 11 0 0 0\n\t\t\tWall 5 12 0 0 0\n\t\t\tWall 6 0 0 0 0\n\t\t\tWall 6 2 0 0 0\n\t\t\tWall 6 7 0 0 0\n\t\t\tWall 6 8 0 0 0\n\t\t\tWall 6 9 0 0 0\n\t\t\tWall 6 10 0 0 0\n\t\t\tWall 6 11 0 0 0\n\t\t\tWall 6 12 0 0 0\n\t\t\tWall 7 0 0 0 0\n\t\t\tWall 7 2 0 0 0\n\t\t\tWall 7 7 0 0 0\n\t\t\tWall 7 8 0 0 0\n\t\t\tWall 7 9 0 0 0\n\t\t\tWall 7 10 0 0 0\n\t\t\tWall 7 11 0 0 0\n\t\t\tWall 7 12 0 0 0\n\t\t\tWall 8 0 0 0 0\n\t\t\tWall 8 2 0 0 0\n\t\t\tWall 8 7 0 0 0\n\t\t\tWall 8 8 0 0 0\n\t\t\tWall 8 9 0 0 0\n\t\t\tWall 8 10 0 0 0\n\t\t\tWall 8 11 0 0 0\n\t\t\tWall 8 12 0 0 0\n\t\t\tWall 9 0 0 0 0\n\t\t\tWall 9 2 0 0 0\n\t\t\tWall 9 7 0 0 0\n\t\t\tWall 9 8 0 0 0\n\t\t\tWall 9 9 0 0 0\n\t\t\tWall 9 10 0 0 0\n\t\t\tWall 9 11 0 0 0\n\t\t\tWall 9 12 0 0 0\n\t\t\tWall 10 0 0 0 0\n\t\t\tWall 10 2 0 0 0\n\t\t\tWall 10 7 0 0 0\n\t\t\tWall 10 8 0 0 0\n\t\t\tWall 10 9 0 0 0\n\t\t\tWall 10 10 0 0 0\n\t\t\tWall 10 11 0 0 0\n\t\t\tWall 10 12 0 0 0\n\t\t\tWall 11 0 0 0 0\n\t\t\tWall 11 1 0 0 0\n\t\t\tWall 11 2 0 0 0\n\t\t\tWall 11 7 0 0 0\n\t\t\tWall 11 8 0 0 0\n\t\t\tWall 11 9 0 0 0\n\t\t\tWall 11 10 0 0 0\n\t\t\tWall 11 11 0 0 0\n\t\t\tWall 11 12 0 0 0\n\t\t\tWall 12 0 0 0 0\n\t\t\tWall 12 1 0 0 0\n\t\t\tWall 12 2 0 0 0\n\t\t\tWall 12 3 0 0 0\n\t\t\tWall 12 4 0 0 0\n\t\t\tWall 12 5 0 0 0\n\t\t\tWall 12 6 0 0 0\n\t\t\tWall 12 7 0 0 0\n\t\t\tWall 12 8 0 0 0\n\t\t\tWall 12 9 0 0 0\n\t\t\tWall 12 10 0 0 0\n\t\t\tWall 12 11 0 0 0\n\t\t\tWall 12 12 0 0 0\n\t\t\tBlock 2 6 9 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 3 6 6 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 4 6 7 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 5 6 8 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 6 6 5 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 7 6 10 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 8 6 11 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 9 6 13 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 10 6 12 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 11 3 4 3 3 0.4 0.8 1 1 0 0 0 0 0 0 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 1 1 0 0 0\n\t\t\t\tWall 1 2 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\t\t\tBlock 11 6 14 3 3 0.4 0.8 1 1 0 0 0 0 0 1 0\n\t\t\t\tWall 0 0 0 0 0\n\t\t\t\tWall 0 2 0 0 0\n\t\t\t\tWall 1 0 0 0 0\n\t\t\t\tWall 2 0 0 0 0\n\t\t\t\tWall 2 1 0 0 0\n\t\t\t\tWall 2 2 0 0 0\n\tBlock 11 1 15 5 5 0.1 0.8 1 1 0 0 0 0 0 0 0\n\t\tRef 1 1 14 1 0 0 1 9 4 0 0 0 0 0 0\n\t\tWall 0 0 0 0 0\n\t\tWall 0 1 0 0 0\n\t\tWall 0 2 0 0 0\n\t\tWall 0 3 0 0 0\n\t\tWall 0 4 0 0 0\n\t\tWall 1 0 0 0 0\n\t\tWall 1 4 0 0 0\n\t\tWall 2 0 0 0 0\n\t\tWall 2 4 0 0 0\n\t\tWall 3 0 0 0 0\n\t\tWall 3 4 0 0 0\n\t\tWall 4 0 0 0 0\n\t\tWall 4 1 0 0 0\n\t\tWall 4 2 0 0 0\n\t\tWall 4 3 0 0 0\n\t\tWall 4 4 0 0 0\n\t\tFloor 3 3 PlayerButton\n",
      "displayPalette": {},
      "rows": [
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#           #",
        "#       #####",
        "#       # # #",
        "#############"
      ],
      "rooms": {},
      "colors": {
        "root": "#3385ff",
        "箱 2": "#ffad33",
        "箱 3": "#3385ff",
        "空间 211": "#808080",
        "ε 9": "#33ff85",
        "空间 221": "#808080",
        "ε1 6": "#33ff85",
        "空间 231": "#808080",
        "ε2 7": "#33ff85",
        "空间 241": "#808080",
        "ε3 8": "#33ff85",
        "空间 251": "#808080",
        "ε4 5": "#33ff85",
        "空间 261": "#808080",
        "ε5 10": "#33ff85",
        "空间 271": "#808080",
        "ε6 11": "#33ff85",
        "空间 281": "#808080",
        "ε7 13": "#33ff85",
        "空间 291": "#808080",
        "ε8 12": "#33ff85",
        "箱 4": "#33ff85",
        "空间 310": "#808080",
        "ε9 14": "#33ff85",
        "箱 15": "#ffad33"
      },
      "playerColor": "#b3006b",
      "sourceUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2786724419&l=english",
      "portalConversion": false
    }
  ]
});
