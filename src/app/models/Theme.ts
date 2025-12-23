export enum themeEnum {
    system = 'system',
    dark = 'dark',
    light = 'light'
}



export const themesValues: any[] = [{
    code: themeEnum.system,
    description: "تلقائي",
    iconURL: '../../../../assets/img/icons_images/system.svg'
},
{
    code: themeEnum.light,
    description: "فاتح",
    iconURL: '../../../../assets/img/icons_images/sun.svg'
},
{
    code: themeEnum.dark,
    description: "داكن",
    iconURL: '../../../../assets/img/icons_images/moon.svg'
}]