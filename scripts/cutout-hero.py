"""Cuts the hero armchair out of its studio backdrop (needs opencv-python-headless and numpy).

Coordinates below are tuned to assets-src/chair.jpg; re-tune them if you replace it.
"""
import cv2, numpy as np
im = cv2.imread('assets-src/chair.jpg'); h,w = im.shape[:2]
lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32)
# model the smooth studio sweep from pixels that are certainly background
ys,xs = np.mgrid[0:h,0:w]
border = np.zeros((h,w),bool); border[:60]=1; border[:, :50]=1; border[:, -90:]=1; border[-18:]=1
A = lambda y,x: np.stack([np.ones_like(x),x/w,y/h,(x/w)**2,(y/h)**2,(x/w)*(y/h),(y/h)**3,(x/w)**3],1).astype(np.float32)
M = A(ys[border],xs[border]); full = A(ys.ravel(),xs.ravel())
bg = np.stack([full @ np.linalg.lstsq(M, lab[...,c][border], rcond=None)[0] for c in range(3)],1).reshape(h,w,3)
diff = lab - bg
chroma = np.linalg.norm(diff[...,1:],axis=2); dark = -diff[...,0]; light = diff[...,0]
fg_seed = (chroma>10)|(dark>60)
mask = np.full((h,w), cv2.GC_PR_BGD, np.uint8)
mask[(chroma>4)|(dark>18)|(light>12)] = cv2.GC_PR_FGD
mask[cv2.erode(fg_seed.astype(np.uint8),np.ones((3,3),np.uint8))>0] = cv2.GC_FGD
mask[border] = cv2.GC_BGD
mask[(chroma<2.5)&(np.abs(diff[...,0])<5)&(mask!=cv2.GC_FGD)] = cv2.GC_BGD
b,f = np.zeros((1,65)),np.zeros((1,65))
cv2.grabCut(im, mask, None, b, f, 6, cv2.GC_INIT_WITH_MASK)
m = np.isin(mask,[cv2.GC_FGD,cv2.GC_PR_FGD]).astype(np.uint8)*255
# drop floor shadows: below the seat keep only warm or dark (timber, bronze, wool) pixels
warm = np.abs(lab[...,1]-128)+np.abs(lab[...,2]-128)
m[(ys>578)&(warm<9)&(lab[...,0]>62)&~((((xs-1037)/57.)**2+((ys-620)/19.)**2)<=1)] = 0
m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2,2),np.uint8))
n,lbl,st,_ = cv2.connectedComponentsWithStats(m)
for i in range(1,n):
    if st[i,cv2.CC_STAT_AREA] < 120: m[lbl==i]=0
# the lamp's thin curved arm: take it straight from the backdrop difference
arm = np.zeros((h,w),np.uint8)
cv2.polylines(arm,[np.array([(962,42),(985,44),(1003,51),(1017,62),(1027,76),(1033,92),(1036,110),(1037,150)],np.int32)],False,255,7,cv2.LINE_AA)
cv2.rectangle(arm,(947,31),(963,50),255,-1)
alpha = cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),np.uint8)),(3,3),0.8)
alpha = np.maximum(alpha, arm)
out = np.dstack([im, alpha])
cv2.imwrite('public/images/hero-chair.png', out)
x, y, bw, bh = cv2.boundingRect((alpha > 20).astype(np.uint8))
cv2.imwrite('public/images/hero-chair.png', cv2.imread('public/images/hero-chair.png', -1)[y:y+bh, x:x+bw], [cv2.IMWRITE_PNG_COMPRESSION, 9])
