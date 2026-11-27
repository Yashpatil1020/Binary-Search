var search = function(nums, target) {
    return binarySearch(nums,0,nums.length-1,target);
};
var binarySearch=function(nums,left,right,target){
    if(left>right){
        return -1;
    }
    let mid= Math.floor(left+(right-left)/2);
    if(nums[mid]===target){
        return mid;
    }
    if(nums[mid]<target){
        return binarySearch(nums, mid+1, right, target);
    }
    return binarySearch(nums,left,mid-1,target);
};