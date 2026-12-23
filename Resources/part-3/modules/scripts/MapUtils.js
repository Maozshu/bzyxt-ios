MapUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54fa9VINB1Ec61jkgitDnKA", "MapUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MapUtils = void 0;
var i = t("../../gameconfigs/LangMgr"), n = t("../../gameconfigs/CFMgr"), r = t("../../models/InventoryDB"), a = t("../../models/vos/RoleBaseInfo"), s = t("../../models/AchieveModel"), l = t("../../models/RoleOtherInfo");
o.MapUtils = {
mapWidth: 0,
mapHeight: 0,
tileWidth: 0,
tileHeight: 0,
gameCoor2Grid: function(t, e, o) {
var i = this.mapGameCoorConvert(t, e, o);
return this.pixel2Grid(i.x, i.y, o);
},
pixel2Grid: function(t, e, o) {
var i;
(i = o || cc.v3()).x = Math.floor(t / this.tileWidth);
i.y = Math.floor(e / this.tileHeight);
return i;
},
grid2GameCoor: function(t, e, o) {
var i = this.grid2Pixel(t, e, o);
return this.mapGameCoorConvert(i.x, i.y, o);
},
grid2Pixel: function(t, e, o) {
var i;
(i = o || cc.v3()).x = t * this.tileWidth;
i.y = e * this.tileHeight;
return i;
},
grid2GCenterCoor: function(t, e, o) {
var i = this.grid2pixcenter(t, e, o);
return this.mapGameCoorConvert(i.x, i.y, o);
},
grid2pixcenter: function(t, e, o) {
var i;
(i = o || cc.v3()).x = (t + .5) * this.tileWidth;
i.y = (e + .5) * this.tileHeight;
return i;
},
mapGameCoorConvert: function(t, e, o) {
o || (o = cc.v3());
o.x = t;
o.y = this.mapHeight * this.tileHeight - e;
return o;
},
decodeAsArray: function(t) {
return c.Base64sec.decodeAsArray(t, 4);
},
saveSpecialNpcData: function(t, e, o) {
if (t.hasOwnProperty("properties")) switch (parseInt(t.properties.subtype)) {
case 1:
var i = {};
i.x = t.properties.x;
i.y = t.properties.y;
o[t.name] = {
npc: e,
movePox: i,
taskId: t.properties.task
};
if (a.RoleBaseInfo.finishTaskObj && a.RoleBaseInfo.finishTaskObj.hasOwnProperty(t.properties.task)) {
e.x = 80 * i.x;
e.y = 80 * i.y;
t.x = 80 * i.x;
t.y = 80 * i.y;
}
break;

case 2:
o[t.name] = {
npc: e,
taskId: -1,
image: t.properties.image
};
break;

case 3:
o[t.name] = {
npc: e,
taskId: -1,
image: ""
};
}
},
getSchoolTitleData: function(t, e) {
var o = {
type: 2,
title: "",
color: [],
path: ""
}, a = t.toString().length, s = Math.pow(10, a - 1), l = Math.floor(t / s), c = t % s;
2 == l && (c = Math.floor(c / 10));
var p = t % 10 % 10;
if (2 == l && c > 0) {
o.type = 2;
var h = i.getSchool(c);
9 != c && (o.title = 4 == p ? i.getText(r.InventoryDB.schoolTitleID(c)) : 5 == p ? h + i.getText(r.InventoryDB.schoolTitleID(9)) : 6 == p ? h + i.getText(r.InventoryDB.schoolTitleID(10)) : 3 == p && 9 == e ? h + i.getText(6077) : i.getText(r.InventoryDB.schoolTitleID(c)));
} else if (1 == l) {
var u = n.getItem(c, "player_title");
o.type = 1;
if (!u) return o;
if (u.icon_title && 0 != parseInt(u.icon_title)) {
o.type = 3;
o.title = i.getText(u.name);
o.path = u.icon_title;
} else {
o.title = i.getText(u.name);
o.color = u.color;
}
}
return o;
},
getSchoolTitleValue: function() {
var t = s.AchieveModel.getAchieveData(), e = 0, o = 200;
if (t.hasOwnProperty("e") && parseInt(t.e) > 0) {
e = parseInt(t.e);
o = Math.pow(10, e.toString().length) + e;
} else {
var i = l.RoleOtherInfo.hastitleLevel;
if (i.length > 0) {
var n = i.split("_");
o = 200 + 10 * parseInt(n[0]) + parseInt(n[1]);
}
}
return o;
}
};
var c = c || {};
c.Base64sec = {
name: "Jacob__Codec__Base64"
};
c.Base64sec._keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
c.Base64sec.decode = function(t) {
var e, o, i, n, r, a, s = [], l = 0;
t = t.replace(/[^A-Za-z0-9\+\/\=]/g, "");
for (;l < t.length; ) {
e = this._keyStr.indexOf(t.charAt(l++)) << 2 | (n = this._keyStr.indexOf(t.charAt(l++))) >> 4;
o = (15 & n) << 4 | (r = this._keyStr.indexOf(t.charAt(l++))) >> 2;
i = (3 & r) << 6 | (a = this._keyStr.indexOf(t.charAt(l++)));
s.push(String.fromCharCode(e));
64 !== r && s.push(String.fromCharCode(o));
64 !== a && s.push(String.fromCharCode(i));
}
return s.join("");
};
c.Base64sec.decodeAsArray = function(t, e) {
var o, i, n, r = this.decode(t), a = [];
for (o = 0, n = r.length / e; o < n; o++) {
a[o] = 0;
for (i = e - 1; i >= 0; --i) a[o] += r.charCodeAt(o * e + i) << 8 * i;
}
return a;
};
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../models/AchieveModel": "AchieveModel",
"../../models/InventoryDB": "InventoryDB",
"../../models/RoleOtherInfo": "RoleOtherInfo",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo"
} ],