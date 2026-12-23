BubblePlotPlayer: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "209c0E0oTBKnZWVqzNqmi+8", "BubblePlotPlayer");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BubblePlotPlayer = void 0;
var i = t("../../../gameconfigs/LangMgr"), n = function() {
function t() {}
t.prototype.play = function(t, e) {
return t.bubbleUpLabel(i.getText(e.data), 2, e.bubble, e.shake);
};
return t;
}();
o.BubblePlotPlayer = n;
cc._RF.pop();
}, {
"../../../gameconfigs/LangMgr": "LangMgr"
} ],