import { isString, isObject, isArray, merge, concat } from 'lodash-es';
import LectureSeries from '../models/LectureSeries.js';

const parseJSON = (value) => {
  if (!value) return undefined;
  if (isObject(value)) return value;
  if (isString(value)) {
    try { return JSON.parse(value); } catch { return value; }
  }
  return value;
};

const buildBody = (req) => {
  const body = merge({}, req.body);

  ['lecturer_details', 'date_time', 'to_contact', 'suppliments'].forEach((key) => {
    if (body[key]) body[key] = parseJSON(body[key]);
  });

  if (req.uploadedThumbnail) body.thumbnail = req.uploadedThumbnail;

  if (req.uploadedSuppliments?.length) {
    const existing = isArray(body.suppliments) ? body.suppliments : [];
    body.suppliments = concat(existing, req.uploadedSuppliments);
  }

  return body;
};

export const getAll = async (req, res) => {
  try {
    const items = await LectureSeries.find().sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const item = await LectureSeries.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const create = async (req, res) => {
  try {
    const item = await LectureSeries.create(buildBody(req));
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const update = async (req, res) => {
  try {
    const item = await LectureSeries.findByIdAndUpdate(req.params.id, buildBody(req), {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const addSuppliment = async (req, res) => {
  try {
    const { url, name, type, source } = req.body;
    if (!url) return res.status(400).json({ success: false, message: 'url is required' });
    if (source && !['cloudinary', 'drive', 'external'].includes(source)) {
      return res.status(400).json({ success: false, message: 'source must be cloudinary, drive, or external' });
    }

    const item = await LectureSeries.findByIdAndUpdate(
      req.params.id,
      { $push: { suppliments: { url, name, type, source } } },
      { new: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const removeSuppliment = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ success: false, message: 'url is required' });

    const item = await LectureSeries.findByIdAndUpdate(
      req.params.id,
      { $pull: { suppliments: { url } } },
      { new: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const remove = async (req, res) => {
  try {
    const item = await LectureSeries.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
