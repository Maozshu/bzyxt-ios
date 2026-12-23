NpcActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "9d060GVh0tLHZcwZkxLEoXS", "NpcActor");
var i, n = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.NpcActor = void 0;
var a = t("../../../utils/SpineUtils"), s = t("../../../gameconfigs/CFMgr"), l = t("./NpcActorBase"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scale = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.isHuman = !1;
this.type = 2;
};
e.prototype.setNpcID = function(t) {
this.npcID = t;
var e = s.getItem(t, "npc");
if (e.speciallook) {
var o = e.speciallook.split("|");
if (o.length >= 1) for (var i = 0; i < o.length; i++) {
var n = o[i].split(",");
if (n && n.length > 1 && 4 == n[0]) {
this.mediator.node.scaleX = parseInt(n[1]);
this.mediator.node.scaleY = parseInt(n[1]);
this.bubblePanel.scale = 1 / parseInt(n[1]);
}
}
}
this.sex = e.sex;
var r = this.bundle, a = "Cboy_atk", l = r.get("Cboy_atk/Cboy_atk_json", cc.TextAsset).text;
this.skeletonStr = l;
var c = [ this.newCopy(r.get(a + "/hit_0", cc.JsonAsset)), this.newCopy(r.get(a + "/atk_0", cc.JsonAsset)), this.newCopy(r.get(a + "/anqi_0", cc.JsonAsset)), this.newCopy(r.get(a + "/stand_0", cc.JsonAsset)), this.newCopy(r.get(a + "/juqi_0", cc.JsonAsset)), this.newCopy(r.get(a + "/jian_0", cc.JsonAsset)), this.newCopy(r.get(a + "/gun_0", cc.JsonAsset)), this.newCopy(r.get(a + "/dao_0", cc.JsonAsset)), this.newCopy(r.get(a + "/bian_0", cc.JsonAsset)), this.newCopy(r.get(a + "/quan_0", cc.JsonAsset)), this.newCopy(r.get(a + "/taopao_0", cc.JsonAsset)), this.newCopy(r.get(a + "/quanjuqi_0", cc.JsonAsset)), this.newCopy(r.get(a + "/taopaoshibai_0", cc.JsonAsset)), this.newCopy(r.get(a + "/hitjitui_0", cc.JsonAsset)), this.newCopy(r.get(a + "/hitjifei_0", cc.JsonAsset)), this.newCopy(r.get(a + "/hitjidao_0", cc.JsonAsset)), this.newCopy(r.get(a + "/yao_0", cc.JsonAsset)), this.newCopy(r.get(a + "/gedang_0", cc.JsonAsset)), this.newCopy(r.get(a + "/huajie_0", cc.JsonAsset)), this.newCopy(r.get(a + "/yichu_0", cc.JsonAsset)) ];
this.atlas = r.get("pvpcommon/texiao_atlas", cc.TextAsset).text;
var p = e.ModelID, h = cc.assetManager.getBundle("colorRes").get("npcs/" + p, cc.Texture2D), u = h.width, f = h.height, d = "\n" + p + ".png\nsize: 255,255\nformat: RGBA8888\nfilter: Linear,Linear\nrepeat: none\nNPC/nangong\n  rotate: false\n  xy: 0, 0\n  size: " + u + ", " + f + "\n  orig: " + u + ", " + f + "\n  offset: 0, 0\n  index: -1\ntou/B_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/pang_F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/shou_1F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/shou_F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1001_wuqi/1001_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1101_wuqi/1101_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1101_wuqi/1101_wuqi_cy\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1201_wuqi/1201_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1211_wuqi/1211_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n";
d += r.get("pvpcommon/mp_npc_atlas", cc.TextAsset).text;
this.atlas += d;
this.textures = [ r.get("pvpcommon/texiao", cc.Texture2D), h ];
this.textureNames = [ "texiao.png", p + ".png" ];
this.defaultSkData = this.createSkeletonData(c);
this.skin = "default";
};
e.prototype.createSkeletonData = function(t) {
var e = a.SpineUtils.createSkeletonJsonMP(this.skeletonStr, t, null, null, 0, null, null, 4);
return this.getSkeletonData(e, this.atlas, this.textures, this.textureNames);
};
e.prototype.getActJson = function(t) {
return this.newCopy(this.bundle.get("Cboy_atk/" + t + "_0", cc.JsonAsset));
};
return r([ c ], e);
}(l.NpcActorBase);
o.NpcActor = p;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../utils/SpineUtils": "SpineUtils",
"./NpcActorBase": "NpcActorBase"
} ],