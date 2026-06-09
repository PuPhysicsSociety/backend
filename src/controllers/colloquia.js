import { merge, isString, isObject } from 'lodash-es';
import Colloquium from '../models/Colloquium.js';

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

  if (body.speaker) body.speaker = parseJSON(body.speaker);
  if (req.uploadedPoster) body.poster = req.uploadedPoster;

  return body;
};

export const getAll = async (req, res) => {
  try {
    const items = await Colloquium.find().sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getOne = async (req, res) => {
  try {
    const item = await Colloquium.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const create = async (req, res) => {
  try {
    const item = await Colloquium.create(buildBody(req));
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const update = async (req, res) => {
  try {
    const item = await Colloquium.findByIdAndUpdate(req.params.id, buildBody(req), {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

export const remove = async (req, res) => {
  try {
    const item = await Colloquium.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
