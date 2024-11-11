function testCode() {
    return runAllTests();
}

function runAllTests() {
    let passed = 0;
    let failed = 0;
    
    // Test 1: Variables
    if (testVariables()) {
        console.log('✓ Variables test passed');
        passed++;
    } else {
        console.log('✗ Variables test failed');
        failed++;
    }
    
    // Test 2: Functions
    if (testFunctions()) {
        console.log('✓ Functions test passed');
        passed++;
    } else {
        console.log('✗ Functions test failed');
        failed++;
    }
    
    // Test 3: Arrays
    if (testArrays()) {
        console.log('✓ Arrays test passed');
        passed++;
    } else {
        console.log('✗ Arrays test failed');
        failed++;
    }
    
    console.log('\nTest Results: ' + passed + ' passed, ' + failed + ' failed');
    return passed > failed;
}

function testVariables() {
    let a = 10;
    return a === 10;
}

function testFunctions() {
    function add(x, y) { return x + y; }
    return add(2, 3) === 5;
}

function testArrays() {
    let arr = [1, 2, 3];
    return arr.length === 3 && arr[0] === 1;
}