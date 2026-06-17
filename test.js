function validateInput(cpu, users, memory)
{
    if(cpu < 0 || cpu > 100) return false;
    if(memory < 0 || memory > 100) return false;
    if(users < 0) return false;

    return true;
}

test("Correct data", () => {
    expect(validateInput(50,100,60)).toBe(true);
});

test("Negative CPU", () => {
    expect(validateInput(-1,100,60)).toBe(false);
});