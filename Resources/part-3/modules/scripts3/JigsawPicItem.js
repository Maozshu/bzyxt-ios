JigsawPicItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0091fpbtsZGLb9WK+SS69FS", "JigsawPicItem");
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
o.JigsawPicItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/utils/EvName"), c = t("../../../../scripts/core/events/MessageCenter"), p = t("../../../model3/JigsawModel"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.refresh();
};
e.prototype.refresh = function() {
p.JigsawModel.lightPics[this.data.toString()] ? p.JigsawModel.setPic(this.node, "jigsaw_" + this.data.toString(), 0) : p.JigsawModel.setPic(this.node, "jigsaw_u" + p.JigsawModel.getPicIndexInGroup(this.data).toString(), 1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(a.EvName.JIGSAW_RANDOM_LIGHT, this.onRandomLight, this);
c.MessageCenter.on(a.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(a.EvName.JIGSAW_RANDOM_LIGHT, this.onRandomLight, this);
c.MessageCenter.off(a.EvName.JIGSAW_SPECIFY_LIGHT, this.onSpecifyLight, this);
};
e.prototype.onRandomLight = function() {
this.refresh();
};
e.prototype.onSpecifyLight = function() {
this.refresh();
};
return n([ h ], e);
}(r.UIComponent));
o.JigsawPicItem = u;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/JigsawModel": "JigsawModel"
} ],