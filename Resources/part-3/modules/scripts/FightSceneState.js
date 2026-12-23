FightSceneState: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "e7250SDQ+JIAKh5z+BE4V5B", "FightSceneState");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.FightSceneState = void 0;
var i = function() {
function t() {
this._curEffect = "";
this._sceneEffect = "";
}
Object.defineProperty(t.prototype, "sceneEffect", {
get: function() {
return this._sceneEffect;
},
set: function(t) {
t !== this._sceneEffect && (this._sceneEffect = t);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "need2Change", {
get: function() {
return this._curEffect !== this._sceneEffect;
},
enumerable: !1,
configurable: !0
});
t.prototype.reset = function() {
this._sceneEffect = "";
};
t.prototype.change = function() {
this._curEffect = this._sceneEffect;
};
return t;
}();
o.FightSceneState = i;
cc._RF.pop();
}, {} ],