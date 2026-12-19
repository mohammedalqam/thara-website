/** DEC-R19-01: the optional enhancement is not enabled for unverified fixtures.
 * A same filename alone does not establish approved villa ownership or matching crop.
 * No DOM interception, view-transition-name, overlay or delay is installed in R19.
 */
export const N01_ENABLED = false;
export const N01_DURATION_MS = 480;
export type N01Asset = {
  villaId: string;
  assetId: string;
  cropId: string;
  identityVerified: boolean;
  ready: boolean;
};
export type N01Conditions = {
  supported: boolean;
  sameOrigin: boolean;
  reduced: boolean;
  coarse: boolean;
  slow: boolean;
  modified: boolean;
  backward: boolean;
  dialogOpen: boolean;
  editing: boolean;
  busy: boolean;
};
export function n01Eligible(source: N01Asset, target: N01Asset, c: N01Conditions) {
  return N01_ENABLED && source.identityVerified && target.identityVerified
    && source.ready && target.ready && source.villaId === target.villaId
    && source.assetId === target.assetId && source.cropId === target.cropId
    && c.supported && c.sameOrigin && !c.reduced && !c.coarse && !c.slow
    && !c.modified && !c.backward && !c.dialogOpen && !c.editing && !c.busy;
}
