EnlargePlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fcf92mPpm1NuK9n6oKrnA5U", "EnlargePlayer");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.EnlargePlayer = void 0;
var i = t("../../../gameconfigs/LangMgr"), n = function() {
function t() {}
t.prototype.play = function(t, e) {
var o = cc.tween;
return new Promise(function(n) {
o(t.node).to(.25, {
scale: 1.5
}).call(function() {
t.bubbleUpLabel(i.getText(e.data), 2, e.bubble, e.shake);
}).delay(2).to(.25, {
scale: 1
}).call(n).start();
});
};
return t;
}();
o.EnlargePlayer = n;
cc._RF.pop();
}, {
"../../../gameconfigs/LangMgr": "LangMgr"
} ],