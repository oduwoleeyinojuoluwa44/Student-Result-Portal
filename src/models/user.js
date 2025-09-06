module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      full_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },
      password_hash: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('student', 'lecturer', 'admin'),
        allowNull: false,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'departments',
          key: 'id',
        },
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'users',
      timestamps: false,
    }
  );

  User.associate = (models) => {
    User.hasOne(models.StudentProfile, { foreignKey: 'user_id' });
    User.hasMany(models.Result, { foreignKey: 'added_by', as: 'addedResults' });
    User.hasMany(models.Result, { foreignKey: 'approved_by', as: 'approvedResults' });
    User.hasMany(models.AuditLog, { foreignKey: 'user_id' });
    User.belongsTo(models.Department, { foreignKey: 'department_id' });
  };

  return User;
};