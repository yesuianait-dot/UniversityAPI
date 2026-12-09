// services/courseService.test.js
const { registerStudent } = require("./courseService");

describe("registerStudent", () => {
  test("1. Нээлттэй хичээлд оюутан бүртгэх", async () => {
    const repo = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: "open", studentIds: [] }),
      addStudent: jest.fn().mockResolvedValue(true)
    };

    const result = await registerStudent(repo, 1, 100);

    expect(result.success).toBe(true);
    expect(repo.addStudent).toHaveBeenCalledWith(1, 100);
    expect(repo.addStudent).toHaveBeenCalledTimes(1);
  });

  test("2. Хичээл олдоогүй бол алдаа", async () => {
    const repo = {
      findById: jest.fn().mockResolvedValue(null),
      addStudent: jest.fn()
    };

    await expect(registerStudent(repo, 99, 100)).rejects.toThrow("Хичээл олдсонгүй");
    expect(repo.addStudent).not.toHaveBeenCalled();
  });

  test("3. Бүртгэл хаалттай бол addStudent дуудагдахгүй", async () => {
    const repo = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: "closed", studentIds: [] }),
      addStudent: jest.fn()
    };

    await expect(registerStudent(repo, 1, 100)).rejects.toThrow("Бүртгэл хаагдсан байна");
    expect(repo.addStudent).not.toHaveBeenCalled();
  });

  test("4. Repository алдааг зөв дамжуулна", async () => {
    const repo = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: "open", studentIds: [] }),
      addStudent: jest.fn().mockRejectedValue(new Error("DB хадгалах алдаа"))
    };

    await expect(registerStudent(repo, 1, 100)).rejects.toThrow("DB хадгалах алдаа");
  });

  test("5. Давхар бүртгэлээс хамгаална", async () => {
    const repo = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: "open", studentIds: [100] }),
      addStudent: jest.fn()
    };

    await expect(registerStudent(repo, 1, 100)).rejects.toThrow("аль хэдийн бүртгэлтэй");
    expect(repo.addStudent).not.toHaveBeenCalled();
  });

  test("6. courseId эсвэл studentId дутуу бол алдаа", async () => {
    const repo = { findById: jest.fn(), addStudent: jest.fn() };

    await expect(registerStudent(repo, null, 100)).rejects.toThrow("шаардлагатай");
    await expect(registerStudent(repo, 1, undefined)).rejects.toThrow("шаардлагатай");
    expect(repo.findById).not.toHaveBeenCalled();
  });

  test("7. studentIds талбаргүй хичээлд бүртгэх", async () => {
    const repo = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: "open" }),
      addStudent: jest.fn().mockResolvedValue(true)
    };

    const result = await registerStudent(repo, 1, 100);

    expect(result.success).toBe(true);
    expect(repo.addStudent).toHaveBeenCalledWith(1, 100);
  });
});