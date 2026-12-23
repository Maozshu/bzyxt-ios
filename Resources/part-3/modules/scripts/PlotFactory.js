PlotFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "20e6duvcuhItabdwx+IBjix", "PlotFactory");
Object.defineProperty(o, "__esModule", {
value: !0
});
var i = t("./BubblePlotPlayer"), n = t("./EnlargePlayer"), r = function() {
function t() {}
t.createPlayer = function(t) {
switch (t) {
case 4:
return new n.EnlargePlayer();

default:
return new i.BubblePlotPlayer();
}
};
return t;
}();
o.default = r;
cc._RF.pop();
}, {
"./BubblePlotPlayer": "BubblePlotPlayer",
"./EnlargePlayer": "EnlargePlayer"
} ],