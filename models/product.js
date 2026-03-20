const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database')

class product extends Model {}

product.init(
  {
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4   
      },
      productName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      images: [{
        type: DataTypes.STRING,
        allowNull: false,
        get() {
          const value = this.getDataValue('images');
          return value ? JSON.parse(value): [];
        },

        set(val) {
          this.setDataValue('images', JSON.stringify(val));
        }
      }],
      description: {
        type: DataTypes.STRING,
        allowNull: false
      },
      price: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE
      }
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'product', // We need to choose the model name
  },
);

module.exports = product

