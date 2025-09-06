module.exports = (sequelize, DataTypes) => {
  const StudentProfile = sequelize.define(
    'StudentProfile',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      matric_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      level: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      entry_year: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'student_profiles',
      timestamps: false,
    }
  );

  StudentProfile.associate = (models) => {
    StudentProfile.belongsTo(models.User, { foreignKey: 'user_id' });
    StudentProfile.hasMany(models.Result, { foreignKey: 'student_id' });
  };

  return StudentProfile;
};