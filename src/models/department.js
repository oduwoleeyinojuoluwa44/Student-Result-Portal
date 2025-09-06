module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define(
    'Department',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: 'departments',
      timestamps: false,
    }
  );

  Department.associate = (models) => {
    Department.hasMany(models.User, { foreignKey: 'department_id' });
    Department.hasMany(models.Course, { foreignKey: 'department_id' });
  };

  return Department;
};