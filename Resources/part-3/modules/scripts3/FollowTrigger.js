FollowTrigger: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c7b238gT21K16BHq13/pi1R", "FollowTrigger");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FollowTrigger = void 0;
var i = t("../../../scripts/core/utils/RectUtils"), s = function() {
function t(t, e, o, i) {
this._rect = null;
this.out = null;
this.hitting = !1;
this._rect = cc.rect(t, e, o, i);
}
t.prototype.getBoundingBox = function() {
return this._rect;
};
t.prototype.checkHit = function(t) {
if (i.RectUtils.rectContainsRect(this._rect, t)) {
if (this.hitting) return !1;
this.hitting = !0;
return !0;
}
this.hitting = !1;
return !1;
};
return t;
}();
o.FollowTrigger = s;
cc._RF.pop();
}, {
"../../../scripts/core/utils/RectUtils": void 0
} ],