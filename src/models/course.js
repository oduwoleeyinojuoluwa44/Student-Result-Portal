module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define(
    'Course',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      course_code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      course_title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      department_id: {
        type: DataTypes.INTEGER,
        references: {
          model: 'departments',
          key: 'id',
        },
      },
      unit: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      level: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      semester: {
        type: DataTypes.ENUM('first', 'second'),
        allowNull: false,
      },
    },
    {
      tableName: 'courses',
      timestamps: false,
    }
  );

  Course.associate = (models) => {
    Course.belongsTo(models.Department, { foreignKey: 'department_id' });
    Course.hasMany(models.Result, { foreignKey: 'course_id' });
  };

  return Course;
};