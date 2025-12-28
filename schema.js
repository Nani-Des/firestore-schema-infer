{
  "Department": {
    "fields": {
      "Department Name": [
        "string"
      ],
      "Department ID": [
        "string"
      ]
    }
  },
  "Hospital": {
    "fields": {
      "Background Image": [
        "string"
      ],
      "Hospital ID": [
        "string"
      ],
      "Logo": [
        "string"
      ],
      "Hospital Department": [
        "object",
        "array",
        "map/object"
      ],
      "Hospital Name": [
        "string"
      ],
      "City": [
        "string"
      ],
      "Contact": [
        "string"
      ],
      "Region": [
        "string"
      ],
      "Shift Timings": [
        "object",
        "map/object"
      ],
      "Lng": [
        "number"
      ],
      "Lat": [
        "number"
      ],
      "lastUpdated": [
        "object",
        "timestamp"
      ],
      "averageRating": [
        "number"
      ],
      "ratingCount": [
        "number"
      ],
      "Location": [
        "string"
      ]
    }
  },
  "KnowledgePacks": {
    "fields": {
      "Category": [
        "string"
      ],
      "articles": [
        "object",
        "array",
        "map/object"
      ]
    }
  },
  "Users": {
    "fields": {
      "Role": [
        "boolean"
      ],
      "Status": [
        "boolean"
      ],
      "Mobile Number": [
        "string"
      ],
      "User ID": [
        "string"
      ],
      "Email": [
        "string"
      ],
      "CreatedAt": [
        "object",
        "timestamp"
      ],
      "Region": [
        "string"
      ],
      "User Pic": [
        "string"
      ],
      "Lname": [
        "string"
      ],
      "Fname": [
        "string"
      ],
      "fcmToken": [
        "object",
        "string"
      ],
      "MobileNumber": [
        "string"
      ],
      "UserID": [
        "string"
      ],
      "UserPic": [
        "string"
      ],
      "Hospital ID": [
        "string"
      ],
      "Title": [
        "string"
      ],
      "Experience": [
        "number"
      ],
      "Department ID": [
        "string"
      ],
      "Designation": [
        "string"
      ],
      "HospitalID": [
        "string"
      ],
      "DepartmentID": [
        "string"
      ],
      "id": [
        "string"
      ],
      "CreateAt": [
        "object",
        "timestamp"
      ]
    }
  },

}


//Hospital collection [adminId: hospitalAdminUid,managers: [doctorUid1, doctorUid2],createdBy: mainAdminUid]
//Users collection[baseRole, permissions, adminLevel, hospitalScope,isAdmin]