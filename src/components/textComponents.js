export const textComponents = (k) => {

    const gitHubText = add([
        k.text("GitHub", {
            size: 30,
            font: "pixelFonts",
            outline: { width: 4, color: k.rgb(255, 255, 255) }
        }),
        k.pos(52, 230),
        k.color(255, 255, 255),
    ])


    const projectsText = add([
        k.text("Projects", {
            size: 30,
            font: "pixelFonts",
            outline: { width: 4, color: k.rgb(255, 255, 255) }
        }),
        k.pos(52, 130),
        k.color(255, 255, 255),
    ])

}