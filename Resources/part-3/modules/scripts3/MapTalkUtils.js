MapTalkUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "12536mOkPJIDYfyFskXgozL", "MapTalkUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MapTalkUtils = void 0;
var i = t("../../../scripts/gamescenes/eventtriggers/EventTriggerFactory"), s = t("../../../scripts/gamescenes/maputils/MapUtils"), n = t("../../../scripts/mgrs/BundleMgr"), r = t("../../../scripts/mgrs/GSceneMgr"), a = t("../../../scripts/mgrs/LayerMgr"), c = t("../../../scripts/utils/LayerMask"), p = t("../../../scripts/utils/MadUtilsTS");
o.MapTalkUtils = {
outV2: cc.v2(),
createTrigger: function(t, e) {
var o = r.GSceneMgr.scene.getNpcById(t[1]);
if (!o) return !1;
o.getPosition(this.outV2);
var s = 2 * t[2] + 1, n = i.EventTriggerFactory.getCustomETObj("approachNpc");
n.id = parseInt(e) + t[1] + t[2];
n.width = 80 * s;
n.height = 80 * s;
n.name = t[1] + ":" + t[2];
var a = this.outV2.x - n.width / 2, c = this.outV2.y - n.height / 2;
r.GSceneMgr.scene.addCostumEventTrigger(a, c, n);
},
mapBubbleUI: function(t, e) {
var o, i = null === (o = r.GSceneMgr.scene) || void 0 === o ? void 0 : o.ceilinglayer;
return i ? new Promise(function(o, r) {
n.default.prefabs.load("FightDialogueUI", cc.Prefab, function(n, l) {
if (cc.isValid(t, !0)) {
var h = cc.instantiate(l);
p.MadUtilsTS.changeLayerFor(h, c.LayerMask.map);
i.addChild(h);
var u = h.addComponent("FightDialogueUI");
u.setData(e);
var d = u.getWidth() + 20, g = u.getHeight(), m = cc.view.getVisibleSize(), f = cc.v2(0, 0), y = !1;
t.getPosition(f);
var v = a.LayerMgr.camera.node.position.x, _ = a.LayerMgr.camera.node.position.y;
if (cc.rect(v - m.width / 2, _ - m.height / 2, v + m.width / 2, _ + m.height / 2).contains(f)) {
y = !0;
f.x -= a.LayerMgr.camera.node.position.x;
f.y -= a.LayerMgr.camera.node.position.y;
}
var M = 0, C = 150;
if (y) {
if (f.x > 0) d / 2 > (I = m.width / 2 - f.x) && (M = -(d / 2 - I)); else {
var I;
d / 2 > (I = m.width / 2 + f.x) && (M = d / 2 - I);
}
if (f.y > 0) {
var b = m.height / 2 - f.y;
150 + g > b && (C -= 150 + g - b);
}
} else {
var N = s.MapUtils.mapWidth * s.MapUtils.tileWidth - d / 2, T = s.MapUtils.mapHeight * s.MapUtils.tileHeight - g / 2;
f.x < d / 2 ? M = d / 2 - f.x : f.x > N && (M = N - f.x);
f.y > T && (C = T - f.y);
}
Math.abs(M) > 360 && (M = 0);
t.getPosition(f);
f.x += M;
f.y += C;
h.setPosition(f);
o(h);
} else r();
});
}) : Promise.reject();
}
};
cc._RF.pop();
}, {
"../../../scripts/gamescenes/eventtriggers/EventTriggerFactory": void 0,
"../../../scripts/gamescenes/maputils/MapUtils": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/utils/LayerMask": void 0,
"../../../scripts/utils/MadUtilsTS": void 0
} ],