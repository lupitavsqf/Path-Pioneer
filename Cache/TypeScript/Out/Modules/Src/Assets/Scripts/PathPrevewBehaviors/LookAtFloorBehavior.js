"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LookAtFloorBehavior = void 0;
/**
 * Specs Inc. 2026
 * Look At Floor Behavior component for the Path Pioneer Spectacles lens.
 */
const LinearAlgebra_1 = require("../Helpers/LinearAlgebra");
const LensInitializer_1 = require("../LensInitializer");
class LookAtFloorBehavior {
    constructor(maxDist, camTr) {
        this.maxDist = maxDist;
        this.camTr = camTr;
        this.vec3up = vec3.up();
        this.floorPoint = vec3.zero();
        this.oVel = 0;
        this.smoothVel = 0;
    }
    start() {
        this.oPos = this.getFloorPoint();
        this.oRot = quat.quatIdentity();
    }
    stop() { }
    getFloorPoint() {
        this.floorPoint.y = LensInitializer_1.LensInitializer.getInstance().getPlayerGroundPos().y;
        return this.floorPoint;
    }
    getBehavior() {
        const pos = this.getPos();
        if (pos) {
            const rot = this.getRot(pos);
            const vel = this.smoothVel;
            return { pos, rot, vel };
        }
        else {
            const rot = undefined;
            const vel = undefined;
            return { pos, rot, vel };
        }
    }
    getPos() {
        // Get the point at which look intersects our current "floor" plane
        let pos = LinearAlgebra_1.LinearAlgebra.intersectLinePlane(this.camTr.getWorldPosition(), this.camTr.back, this.getFloorPoint(), this.vec3up);
        if (pos) {
            const camOnSurfacePos = LensInitializer_1.LensInitializer.getInstance().getPlayerGroundPos();
            // enforce a max distance
            const dist = camOnSurfacePos.distance(pos);
            if (dist > this.maxDist) {
                let camFlatFwd = this.camTr.back;
                camFlatFwd.y = 0;
                camFlatFwd = camFlatFwd.normalize();
                pos = camOnSurfacePos.add(camFlatFwd.uniformScale(this.maxDist));
            }
        }
        return pos;
    }
    getRot(pos) {
        const dir = this.oPos.sub(pos);
        this.oPos = pos;
        const dt = getDeltaTime();
        const dist = dir.length;
        // Filter jitter
        if (dt > 0.0001) {
            const vel = dist / dt;
            if (vel > 20) {
                this.smoothVel = MathUtils.lerp(this.oVel, vel, 3 * dt);
                this.oVel = this.smoothVel;
                const fwd = dir.normalize();
                let rot = quat.lookAt(fwd, this.vec3up);
                rot = quat.slerp(this.oRot, rot, 2 * dt);
                this.oRot = rot;
                return rot;
            }
            else {
                return undefined;
            }
        }
        else {
            return undefined;
        }
    }
}
exports.LookAtFloorBehavior = LookAtFloorBehavior;
//# sourceMappingURL=LookAtFloorBehavior.js.map