RogueGather: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "900844KmURLEZgSe8kI2CZK", "RogueGather");
var i, s = this && this.__extends || (i = function(t, e) {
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueGather = void 0;
var r = t("../../../scripts/gamescenes/objects/TouchableObj"), a = t("../../model3/RogueModel"), c = cc._decorator.ccclass, p = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
this.node.addComponent(sp.Skeleton);
this.addSpineAction(this.node, "ui/uiSpine/rogue/star_yellow3", 1, "1");
};
e.prototype.setMyData = function(t) {
this.id = t;
};
e.prototype.testMethod = function(t) {
var e = this.node.parent.convertToNodeSpaceAR(t, this.out), o = this.node.getBoundingBox();
this.outV2.x = e.x;
this.outV2.y = e.y;
return o.contains(this.outV2);
};
e.prototype.reaction = function() {
a.RogueModel.gatherItems(this.id);
};
return n([ c ], e);
}(r.TouchableObj);
o.RogueGather = p;
cc._RF.pop();
}, {
"../../../scripts/gamescenes/objects/TouchableObj": void 0,
"../../model3/RogueModel": "RogueModel"
} ],