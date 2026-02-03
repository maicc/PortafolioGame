

export function character_sprites(k){

const omori= add([
    k.sprite("omori_sheet"),
    k.pos(500,500),
    k.scale(3),
    "player"
]);

const aubrey= add([
    k.sprite("aubrey_sheet"),
    k.pos(13,15),
    k.scale(3),
    "player"
]);

const mewo = add([
    k.sprite("mewo", {anim: "idle"}),
    k.pos(22,170),
    k.scale(0.5),
    "mewo"
]);

const background = add ([
    k.sprite("image_background"),
    k.pos(0.0),
    k.z(-1),
    "background"
])
 
}