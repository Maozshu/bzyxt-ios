Bootstrap3: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6c6cbpx2TNAtZmrtAahfIsy", "Bootstrap3");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.cleanup = o.setup = void 0;
var i = t("./model3/ReturnModel"), s = t("./model3/MonopoModel"), n = t("./ui3/activeSystem/monopolySys/MonoplyStateMgr"), r = t("./model3/WuLinAssemblyModel"), a = t("./model3/DollModel"), c = t("./model3/PopGiftModel"), p = t("./model3/SkillKnackModel"), l = t("./model3/PlantTreeModel"), h = t("./model3/EquipSplitModel"), u = t("./model3/ArenaTeamModel"), d = t("./mgrs3/WuLinAssemblyMgr"), g = t("./model3/AutumnModel"), m = t("./model3/LevelBonusModel"), f = t("./model3/DelegateModel"), y = t("./model3/TrickExModel"), v = t("./model3/TrickLotteryModel"), _ = t("./model3/MessModel"), M = t("./model3/FireModel"), C = t("./model3/GoodEvilModel"), I = t("./model3/RedPacketModel"), b = t("./model3/WarmUpModel"), N = t("./model3/LotteryRebateModel"), T = t("./model3/MapBoxModel"), R = t("./model3/AdvancedTaskModel"), P = t("./model3/AlchemyModel"), S = t("./model3/WishTreeModel"), E = t("./model3/RogueModel"), L = t("./model3/RogueRoleModel"), k = t("./model3/SwordsManModel"), B = t("./model3/SkinModel"), A = t("./model3/AchievementModel"), w = t("./model3/AnniversaryModel"), U = t("./model3/JigsawModel"), O = t("./model3/DemonModel"), D = t("./model3/ExploreBoxModel"), x = t("./model3/NewYearBombModel"), F = t("./model3/StatueModel"), j = t("./model3/AutoSaveDecomposeModel"), G = t("./model3/BaguaModel"), H = t("./model3/ChatModelEx"), q = t("./model3/CopyModelEx"), W = t("./model3/SpreadFirePackModel"), V = t("./model3/WeaponSkinModel"), K = t("./model3/PartnerNewModel");
o.setup = function() {
J();
};
var Y = [ i.ReturnModel, s.MonopoModel, n.MonoplyState, r.WuLinAssemblyModel, a.DollModel, c.PopGiftModel, p.SkillKnackModel, l.PlantTreeModel, h.EquipSplitModel, u.ArenaTeamModel, d.WuLinAssemblyMgr, g.AutumnModel, m.LevelBonusModel, f.DelegateModel, y.TrickExModel, v.TrickLotteryModel, _.MessModel, M.FireModel, C.GoodEvilModel, I.RedPacketModel, b.WarmUpModel, N.LotteryRebateModel, T.MapBoxModel, R.AdvancedTaskModel, P.AlchemyModel, S.WishTreeModel, E.RogueModel, L.RogueRoleModel, k.SwordsManModel, B.SkinModel, A.AchievementModel, w.AnniversaryModel, U.JigsawModel, O.DemonModel, D.ExploreBoxModel, x.NewYearBombModel, F.StatueModel, j.AutoSaveDecomposeModel, G.BaguaModel, H.ChatModelEx, q.CopyModelEx, W.SpreadFirePackModel, V.WeaponSkinModel, K.PartnerNewModel ];
function J() {
for (var t = 0; t < Y.length; t++) Y[t].init instanceof Function && Y[t].init();
}
var Q = [ f.DelegateModel, p.SkillKnackModel, s.MonopoModel, E.RogueModel, w.AnniversaryModel, A.AchievementModel, x.NewYearBombModel, W.SpreadFirePackModel ];
o.cleanup = function() {
for (var t = 0; t < Q.length; t++) Q[t].destroy instanceof Function && Q[t].destroy();
};
cc._RF.pop();
}, {
"./mgrs3/WuLinAssemblyMgr": "WuLinAssemblyMgr",
"./model3/AchievementModel": "AchievementModel",
"./model3/AdvancedTaskModel": "AdvancedTaskModel",
"./model3/AlchemyModel": "AlchemyModel",
"./model3/AnniversaryModel": "AnniversaryModel",
"./model3/ArenaTeamModel": "ArenaTeamModel",
"./model3/AutoSaveDecomposeModel": "AutoSaveDecomposeModel",
"./model3/AutumnModel": "AutumnModel",
"./model3/BaguaModel": "BaguaModel",
"./model3/ChatModelEx": "ChatModelEx",
"./model3/CopyModelEx": "CopyModelEx",
"./model3/DelegateModel": "DelegateModel",
"./model3/DemonModel": "DemonModel",
"./model3/DollModel": "DollModel",
"./model3/EquipSplitModel": "EquipSplitModel",
"./model3/ExploreBoxModel": "ExploreBoxModel",
"./model3/FireModel": "FireModel",
"./model3/GoodEvilModel": "GoodEvilModel",
"./model3/JigsawModel": "JigsawModel",
"./model3/LevelBonusModel": "LevelBonusModel",
"./model3/LotteryRebateModel": "LotteryRebateModel",
"./model3/MapBoxModel": "MapBoxModel",
"./model3/MessModel": "MessModel",
"./model3/MonopoModel": "MonopoModel",
"./model3/NewYearBombModel": "NewYearBombModel",
"./model3/PartnerNewModel": "PartnerNewModel",
"./model3/PlantTreeModel": "PlantTreeModel",
"./model3/PopGiftModel": "PopGiftModel",
"./model3/RedPacketModel": "RedPacketModel",
"./model3/ReturnModel": "ReturnModel",
"./model3/RogueModel": "RogueModel",
"./model3/RogueRoleModel": "RogueRoleModel",
"./model3/SkillKnackModel": "SkillKnackModel",
"./model3/SkinModel": "SkinModel",
"./model3/SpreadFirePackModel": "SpreadFirePackModel",
"./model3/StatueModel": "StatueModel",
"./model3/SwordsManModel": "SwordsManModel",
"./model3/TrickExModel": "TrickExModel",
"./model3/TrickLotteryModel": "TrickLotteryModel",
"./model3/WarmUpModel": "WarmUpModel",
"./model3/WeaponSkinModel": "WeaponSkinModel",
"./model3/WishTreeModel": "WishTreeModel",
"./model3/WuLinAssemblyModel": "WuLinAssemblyModel",
"./ui3/activeSystem/monopolySys/MonoplyStateMgr": "MonoplyStateMgr"
} ],