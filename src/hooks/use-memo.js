import { useEffect, useRef } from "react"

const areEqual = (prevDeps, currDeps) => {
    if (prevDeps === null) {
        return false;
    }

    if (prevDeps.length !== currDeps.length) {
        return false;
    }

    for (let i = 0; i < prevDeps.length; i++) {
        if (prevDeps[i] !== currDeps[i]) {
            return false;
        }
    }
    return true;
}

const useCustomMemo = (cb, deps) => {

    const currentRef = useRef(null);
    
    if(!currentRef.current || !areEqual(currentRef.current.deps, deps)) {
        currentRef.current = {
            val: cb(),
            deps
        }
    }

    useEffect(()=>{
        return ()=>{
            currentRef.current = null;
        }
    },[])

    return currentRef.current.val;
}

export default useCustomMemo;