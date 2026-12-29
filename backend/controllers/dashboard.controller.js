const Item = require('../models/Item');
const { ITEM_CATEGORIES } = Item;

// GET /api/dashboard — Get item report statistics
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalReports,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
      categoryCounts,
      recentItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Claimed' }),
      Item.countDocuments({ status: 'Returned' }),
      Item.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
      ]),
      Item.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const categoryMap = categoryCounts.reduce((acc, entry) => {
      acc[entry._id] = entry.count;
      return acc;
    }, {});

    const categoryBreakdown = ITEM_CATEGORIES.map((category) => ({
      category,
      count: categoryMap[category] || 0,
    }));

    return res.status(200).json({
      totalReports,
      lostItems,
      foundItems,
      openReports,
      claimedItems,
      returnedItems,
      categoryBreakdown,
      recentItems,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboardStats,
};
