#include <stdio.h>
#include <stdlib.h>

#define MAX_SIZE 100

int* twoSum(int* nums, int numsSize, int target) {
    for (int i = 0; i < numsSize; ++i) {
        for (int j = i + 1; j < numsSize; ++j) {
            if (nums[i] + nums[j] == target) {
                int* result = (int*)malloc(2 * sizeof(int));
                result[0] = i + 1;
                result[1] = j + 1;
                return result;
            }
        }
    }
    return NULL; // unreachable
}

void printArray(const char* title, int* arr, size_t n) {
    printf("%s: ", title);
    for (size_t i = 0; i < n; ++i) printf("%d ", arr[i]);
    puts("");
}

int main() {
    int target;
    if (scanf("%d", &target) != 1) return -1;

    int nums[MAX_SIZE];
    int size = 0;
    while (size < MAX_SIZE-1 && scanf("%d", &nums[size]) == 1)
        ++size;

    int* res = twoSum(nums, size, target);
    if (!res) {
        puts("No solution");
        return -1;
    }

    printArray("Two Sum Result", res, 2);

    free(res);
    return 0;
}