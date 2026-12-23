MpPartnerActor: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7eff78GdiVBIqVsn2BNspcn", "MpPartnerActor");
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
o.MpPartnerActor = void 0;
var a = t("../../../utils/SpineUtils"), s = t("../../../gameconfigs/CFMgr"), l = t("./NpcActorBase"), c = cc._decorator.ccclass, p = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.scale = 0;
e.isPartner = !0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.isHuman = !1;
this.type = 1;
};
e.prototype.setNpcID = function(t) {
this.npcID = t;
var e = s.getItem(1001, "npc");
this.sex = e.sex;
var o = this.bundle, i = "Cboy_atk", n = o.get("Cboy_atk/Cboy_atk_json", cc.TextAsset).text;
this.skeletonStr = n;
var r = [ this.newCopy(o.get(i + "/hit_0", cc.JsonAsset)), this.newCopy(o.get(i + "/atk_0", cc.JsonAsset)), this.newCopy(o.get(i + "/anqi_0", cc.JsonAsset)), this.newCopy(o.get(i + "/stand_0", cc.JsonAsset)), this.newCopy(o.get(i + "/juqi_0", cc.JsonAsset)), this.newCopy(o.get(i + "/jian_0", cc.JsonAsset)), this.newCopy(o.get(i + "/gun_0", cc.JsonAsset)), this.newCopy(o.get(i + "/dao_0", cc.JsonAsset)), this.newCopy(o.get(i + "/bian_0", cc.JsonAsset)), this.newCopy(o.get(i + "/quan_0", cc.JsonAsset)), this.newCopy(o.get(i + "/taopao_0", cc.JsonAsset)), this.newCopy(o.get(i + "/quanjuqi_0", cc.JsonAsset)), this.newCopy(o.get(i + "/taopaoshibai_0", cc.JsonAsset)), this.newCopy(o.get(i + "/hitjitui_0", cc.JsonAsset)), this.newCopy(o.get(i + "/hitjifei_0", cc.JsonAsset)), this.newCopy(o.get(i + "/hitjidao_0", cc.JsonAsset)), this.newCopy(o.get(i + "/yao_0", cc.JsonAsset)), this.newCopy(o.get(i + "/gedang_0", cc.JsonAsset)), this.newCopy(o.get(i + "/huajie_0", cc.JsonAsset)), this.newCopy(o.get(i + "/yichu_0", cc.JsonAsset)) ];
this.atlas = o.get("pvpcommon/texiao_atlas", cc.TextAsset).text;
var a = e.ModelID, l = cc.assetManager.getBundle("colorRes").get("npcs/" + a, cc.Texture2D), c = l.width, p = l.height, h = "\n" + a + ".png\nsize: 255,255\nformat: RGBA8888\nfilter: Linear,Linear\nrepeat: none\nNPC/nangong\n  rotate: false\n  xy: 0, 0\n  size: " + c + ", " + p + "\n  orig: " + c + ", " + p + "\n  offset: 0, 0\n  index: -1\ntou/B_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/pang_F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/shou_1F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\ntou/shou_F_tou0\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1001_wuqi/1001_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1101_wuqi/1101_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1101_wuqi/1101_wuqi_cy\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1201_wuqi/1201_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n1211_wuqi/1211_wuqi\n  rotate: false\n  xy: 1, 1\n  size: 1, 1\n  orig: 1, 1\n  offset: 0, 0\n  index: -1\n";
h += o.get("pvpcommon/mp_npc_atlas", cc.TextAsset).text;
this.atlas += h;
this.textures = [ o.get("pvpcommon/texiao", cc.Texture2D), l ];
this.textureNames = [ "texiao.png", a + ".png" ];
this.defaultSkData = this.createSkeletonData(r);
this.skin = "default";
this.skeleton.node.opacity = 0;
var u = s.getItem(t, "Friend"), f = cc.assetManager.getBundle("coloravatars").get("friend/" + u.model, sp.SkeletonData);
this.skeletonB.skeletonData = f;
this.skeletonB.node.scaleX = .667;
this.skeletonB.node.scaleY = .667;
};
e.prototype.idle = function(e) {
void 0 === e && (e = !1);
t.prototype.idle.call(this, e);
this.skeletonB.setAnimation(0, "stand", !0);
};
e.prototype.atk = function(e, o, i) {
this.skeletonB.setAnimation(0, "attack", !1);
return t.prototype.atk.call(this, e, o, i);
};
e.prototype.atkB = function(e, o, i) {
this.skeletonB.setAnimation(0, "attack", !1);
return t.prototype.atkB.call(this, e, o, i);
};
e.prototype.hit = function(e, o, i) {
void 0 === i && (i = 0);
return t.prototype.hit.call(this, e, o, i);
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
o.MpPartnerActor = p;
cc._RF.pop();
}, {
"../../../gameconfigs/CFMgr": "CFMgr",
"../../../utils/SpineUtils": "SpineUtils",
"./NpcActorBase": "NpcActorBase"
} ],