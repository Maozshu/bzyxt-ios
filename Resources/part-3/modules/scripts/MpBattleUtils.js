MpBattleUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2a975PFj0FBybq3QxuJvf9Y", "MpBattleUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MpBattleUtils = void 0;
var i = t("../../utils/MadConst");
o.MpBattleUtils = {
toPixels: function(t, e, o) {
var i = 116 * t, n = 110 * e, r = o || cc.v2();
r.x = i + .4 * n;
r.y = .6 * n;
return r;
},
toGrid: function(t, e, o) {
var i = t - 2 / 3 * e, n = 5 / 3 * e, r = o || cc.v2();
r.x = Math.floor((i + 58) / 116);
r.y = Math.floor((n + 55) / 110);
return r;
},
createEffect: function(t, e, o) {
void 0 === o && (o = !0);
var n = cc.assetManager.getBundle("mpbattleres"), r = new cc.Node(), a = r.addComponent(sp.Skeleton);
a.skeletonData = n.get(t + "/" + t, sp.SkeletonData);
a.premultipliedAlpha = !1;
var s = i.madConst.MP_AVATAR_SCALE;
o ? r.setScale((e ? 1 : -1) * s, s) : r.setScale(s, s);
return r;
},
getEffAnimName: function(t, e, o) {
var i = t + "A";
"Qjysm" == t && (e = !e);
if (!e) {
var n = t + "B";
o.findAnimation(n) && (i = n);
}
o.findAnimation(i) || (i = t);
return i;
},
hasEffect: function(t) {
var e = t.split("_")[0];
return cc.assetManager.getBundle("mpbattleres").getInfoWithPath(e + "/" + t);
},
calculateAngle: function(t, e, o, i, n, r) {
var a = t - o, s = e - i, l = n - o, c = r - i, p = (a * l + s * c) / (Math.sqrt(a * a + s * s) * Math.sqrt(l * l + c * c)), h = Math.max(-1, Math.min(1, p)), u = Math.acos(h) * (180 / Math.PI);
return Math.round(u);
}
};
cc._RF.pop();
}, {
"../../utils/MadConst": "MadConst"
} ],