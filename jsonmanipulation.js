const uData = {
  "university": {
    "name": "Global Tech University",
    "departments": [
      {
        "deptId": "CSE",
        "name": "Computer Science",
        "semesters": [
          {
            "sem": 1,
            "subjects": [
              {
                "code": "CS101",
                "name": "Programming Basics",
                "faculty": {
                  "id": "F1",
                  "name": "Dr. Sharma"
                },
                "students": [
                  {
                    "studentId": "S1",
                    "profile": {
                      "name": "Aman",
                      "year": 1
                    },
                    "performance": {
                      "internal": [
                        {
                          "type": "assignment",
                          "marks": 18
                        },
                        {
                          "type": "quiz",
                          "marks": 8
                        }
                      ],
                      "external": {
                        "theory": 65,
                        "practical": 25
                      }
                    }
                  },
                  {
                    "studentId": "S2",
                    "profile": {
                      "name": "Riya",
                      "year": 1
                    },
                    "performance": {
                      "internal": [
                        {
                          "type": "assignment",
                          "marks": 20
                        },
                        {
                          "type": "quiz",
                          "marks": 9
                        }
                      ],
                      "external": {
                        "theory": 70,
                        "practical": 28
                      }
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "deptId": "ECE",
        "name": "Electronics",
        "semesters": [
          {
            "sem": 1,
            "subjects": [
              {
                "code": "EC101",
                "name": "Circuit Theory",
                "faculty": {
                  "id": "F2",
                  "name": "Dr. Verma"
                },
                "students": [
                  {
                    "studentId": "S3",
                    "profile": {
                      "name": "Karan",
                      "year": 1
                    },
                    "performance": {
                      "internal": [
                        {
                          "type": "assignment",
                          "marks": 15
                        },
                        {
                          "type": "quiz",
                          "marks": 7
                        }
                      ],
                      "external": {
                        "theory": 60,
                        "practical": 22
                      }
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
}

const result = [];

const departments = uData.university.departments;

for (let i = 0; i < departments.length; i++) {
  const dept = departments[i];

  const deptObj = {
    deptName: dept.name,
    faculty: []
  };

  for (let j = 0; j < dept.semesters.length; j++) {
    const sem = dept.semesters[j];

    for (let k = 0; k < sem.subjects.length; k++) {
      const sub = sem.subjects[k];

      const facultyObj = {
        facultyId: sub.faculty.id,
        facultyName: sub.faculty.name,
        students: []
      };

      for (let l = 0; l < sub.students.length; l++) {
        const stu = sub.students[l];

        
    let internalTotal = 0;
        for (let m = 0; m < stu.performance.internal.length; m++) {
          internalTotal += stu.performance.internal[m].marks;
        }

    
        const externalTotal =
          stu.performance.external.theory +
          stu.performance.external.practical;

        const total = internalTotal + externalTotal;

        facultyObj.students.push({
          studentId: stu.studentId,
          studentName: stu.profile.name,
            internal: internalTotal,
          external: externalTotal,
          total: total
        });
    }

      deptObj.faculty.push(facultyObj);
      }
}

  result.push(deptObj);
}

console.log(JSON.stringify(result, null, 2));