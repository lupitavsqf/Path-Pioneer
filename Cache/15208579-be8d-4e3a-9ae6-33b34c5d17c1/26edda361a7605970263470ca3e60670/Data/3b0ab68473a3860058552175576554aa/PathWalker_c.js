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
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">PathWalker – runs the walking experience</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Tracks player pace, laps, and progress along the built path.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">References</span>"}
// @input SceneObject cam {"hint":"Camera scene object providing the player world position each frame"}
// @input SceneObject walkPathScreenHUD {"hint":"Screen-space HUD shown while actively walking the path"}
// @input Component.Text averagePaceText {"hint":"Text component displaying the average walking pace"}
// @input Component.Text lapCountText {"hint":"Text component displaying the current lap count"}
// @input AssignableType timerScript {"hint":"Timer script tracking per-lap and session elapsed time"}
// @input AssignableType_1 uiScript {"hint":"UI controller used to show session and navigation panels"}
// @input AssignableType_2 progressBarController {"hint":"ProgressBarController showing how far along the path the player is"}
// @input AssignableType_3 arrowSpawner {"hint":"ArrowsSpawner managing the directional arrow objects along the path"}
// @input AssignableType_4 playerPaceCalulator {"hint":"PlayerPaceCalculator providing pace stats during walking"}
// @input AssignableType_5 warningController {"hint":"WarningController toggled when the player exceeds the speed threshold"}
// @input Component.RenderMeshVisual pathRmv {"hint":"RenderMeshVisual displaying the built path mesh on the ground"}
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
var Module = require("../../../../Modules/Src/Assets/Scripts/PathWalker");
Object.setPrototypeOf(script, Module.PathWalker.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("cam", []);
    checkUndefined("walkPathScreenHUD", []);
    checkUndefined("averagePaceText", []);
    checkUndefined("lapCountText", []);
    checkUndefined("timerScript", []);
    checkUndefined("uiScript", []);
    checkUndefined("progressBarController", []);
    checkUndefined("arrowSpawner", []);
    checkUndefined("playerPaceCalulator", []);
    checkUndefined("warningController", []);
    checkUndefined("pathRmv", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
