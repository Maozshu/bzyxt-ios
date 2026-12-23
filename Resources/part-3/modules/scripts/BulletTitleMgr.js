BulletTitleMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f3e87W7vK1IaqDyWT2or6gt", "BulletTitleMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.bulletTitleMgr = void 0;
var i = function() {
function t() {
this.layer = null;
}
t.prototype.show = function(t, e, o) {
void 0 === e && (e = 3);
void 0 === o && (o = 570);
var i = cc.view.getVisibleSize(), n = new cc.Node(), r = n.addComponent(cc.Label);
n.color = cc.color(0, 0, 0, 255);
r.fontSize = 30;
r.horizontalAlign = cc.Label.HorizontalAlign.LEFT;
r.string = t;
n.anchorX = 0;
var a = n.addComponent(cc.LabelOutline);
a.color = cc.color(255, 255, 255, 255);
a.width = 2;
this.layer.addChild(n);
var s = n.getContentSize(), l = cc.v3(.5 * i.width, o);
n.setPosition(l);
var c = cc.tween;
c(n).repeat(e, c().to(10, {
position: cc.v3(-s.width - .5 * i.width, o)
}).set({
position: l
})).call(function() {
n.removeFromParent(!0);
}).start();
};
return t;
}();
o.bulletTitleMgr = new i();
cc._RF.pop();
}, {} ],