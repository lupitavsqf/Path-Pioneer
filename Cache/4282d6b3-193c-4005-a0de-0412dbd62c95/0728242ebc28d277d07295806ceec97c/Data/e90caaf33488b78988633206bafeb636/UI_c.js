if (script.onAwake) {
    script.onAwake();
    return;
}
function checkUndefined(property, showIfData) {
    for (var i = 0; i < showIfData.length; i++) {
        if (showIfData[i][0] && script[showIfData[i][0]] != showIfData[i][1]) {
            return;
        }
    }
    if (script[property] == undefined) {
        throw new Error("Input " + property + " was not provided for the object " + script.getSceneObject().name);
    }
}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">UI – manages all in-lens UI panels</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Controls visibility of home, tutorial, path creation, and session UI.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Camera</span>"}
// @input SceneObject camObj {"hint":"Camera scene object used as the follow anchor for UI panels"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">UI Panels</span>"}
// @input SceneObject homeUI {"hint":"Root scene object for the home screen UI panel"}
// @input SceneObject duringPathCreationUI {"hint":"Root scene object shown during active path creation"}
// @input SceneObject goToStartUI {"hint":"Root scene object instructing the player to walk to the start line"}
// @input Component.Text goToStartUiDistance {"hint":"Text component inside the go-to-start panel displaying distance to start"}
// @input SceneObject endSessionUI {"hint":"Root scene object for the end-session panel shown while walking"}
// @input Asset.ObjectPrefab pfbLoopUi {"hint":"Prefab instantiated to create the loop lock UI controller"}
// @input SceneObject backplateSo {"hint":"Background plate scene object shown behind the active UI panel"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Tutorial</span>"}
// @input SceneObject warningTutorialUI {"hint":"Root scene object for the safety warning shown before the tutorial"}
// @input SceneObject tutorialUI {"hint":"Root scene object for the main tutorial instructional panel"}
// @input Component.AnimationPlayer tutorialAnimationPlayer {"hint":"AnimationPlayer driving the tutorial clip transitions"}
// @input Component.Text tutorialText {"hint":"Text component displaying the current tutorial instruction"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Logging</span>"}
// @input bool enableLogging {"hint":"Enable general logging"}
// @input bool enableLoggingLifecycle {"hint":"Enable lifecycle logging (onAwake, onStart, onUpdate, onDestroy)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../Modules/Src/Assets/Scripts/UI");
Object.setPrototypeOf(script, Module.UI.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("camObj", []);
    checkUndefined("homeUI", []);
    checkUndefined("duringPathCreationUI", []);
    checkUndefined("goToStartUI", []);
    checkUndefined("goToStartUiDistance", []);
    checkUndefined("endSessionUI", []);
    checkUndefined("pfbLoopUi", []);
    checkUndefined("backplateSo", []);
    checkUndefined("warningTutorialUI", []);
    checkUndefined("tutorialUI", []);
    checkUndefined("tutorialAnimationPlayer", []);
    checkUndefined("tutorialText", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
